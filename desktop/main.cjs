const { app, BrowserWindow, Menu, dialog, session, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
app.setName('Hour Of Code');

// Keep results in a stable, writable location across reinstalls and updates.
app.setPath('userData', path.join(app.getPath('appData'), 'DigitalSchoolCodeQuest'));
app.setAppUserModelId('school.digital.codequest');

let mainWindow;
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    ipcMain.on('save-results', (event, results) => {
      try {
        if (event.sender !== mainWindow?.webContents ||
            event.senderFrame !== mainWindow.webContents.mainFrame ||
            !Array.isArray(results) || results.length > 10000 ||
            results.some(row => !row || typeof row.n !== 'string' || row.n.length > 80 ||
              !Number.isFinite(row.t) || row.t < 0 || !Number.isInteger(row.r) || row.r < 0)) {
          throw new Error('Rezultate të pavlefshme.');
        }
        const folder = path.join(app.getPath('documents'), 'Hour Of Code');
        fs.mkdirSync(folder, {recursive:true});
        const cell = value => {
          let text = String(value);
          if (/^\s*[=+@-]/.test(text)) text = "'" + text;
          return '"' + text.replace(/"/g, '""') + '"';
        };
        const rows = [['Renditja', 'Emri / Ekipi', 'Koha (min:sek)', 'Koha (sekonda)', 'Ekzekutime']];
        results.forEach((row,index) => rows.push([index+1, row.n,
          `${String(Math.floor(row.t/60)).padStart(2,'0')}:${String(row.t%60).padStart(2,'0')}`, row.t, row.r]));
        const csv = '\uFEFF' + rows.map(row=>row.map(cell).join('\t')).join('\r\n') + '\r\n';
        // UTF-16 with tabs: Excel splits columns regardless of the regional list separator.
        for (const [name, content, encoding] of [['Rezultatet.json', JSON.stringify(results,null,2), 'utf8'], ['Rezultatet.csv', csv, 'utf16le']]) {
          const target = path.join(folder,name);
          fs.writeFileSync(target+'.tmp',content,encoding);
          fs.renameSync(target+'.tmp',target);
        }
        event.returnValue = {ok:true, path:path.join(folder,'Rezultatet.csv')};
      } catch (error) {
        event.returnValue = {ok:false, error:error.message};
      }
    });
    session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);
    session.defaultSession.webRequest.onBeforeRequest(
      { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
      (_details, callback) => callback({ cancel: true })
    );

    mainWindow = new BrowserWindow({
      width: 1440,
      height: 960,
      minWidth: 900,
      minHeight: 620,
      title: 'Hour Of Code',
      icon: path.join(__dirname, '../assets/school-logo.png'),
      backgroundColor: '#eef4f7',
      show: false,
      autoHideMenuBar: true,
      webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true,
        preload: path.join(__dirname, 'preload.cjs') }
    });
    mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    mainWindow.webContents.on('will-navigate', event => event.preventDefault());
    mainWindow.once('ready-to-show', () => {
      mainWindow.maximize();
      mainWindow.show();
    });
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: 'Programi', submenu: [{ label: 'Dil', role: 'quit' }] },
      { label: 'Pamja', submenu: [
        { label: 'Ekran i plotë', role: 'togglefullscreen', accelerator: 'F11' },
        { label: 'Zmadho', role: 'zoomIn' },
        { label: 'Zvogëlo', role: 'zoomOut' },
        { label: 'Madhësia normale', role: 'resetZoom' }
      ] },
      { label: 'Ndihmë', submenu: [{ label: 'Për Hour Of Code', click: () => dialog.showMessageBox(mainWindow, {
        type: 'info', title: 'Hour Of Code', message: 'Hour Of Code — Shkolla Digjitale Prizren',
        detail: 'Punon pa internet. Sapo shkruhet emri dhe mbiemri, rezultatet ruhen automatikisht te Documents → Hour Of Code → Rezultatet.csv. Mblidhi këta skedarë nga PC-të e garës.\n\nF11: ekran i plotë. Alt: shfaq menynë.'
      }) }] }
    ]));
    mainWindow.loadFile(path.join(__dirname, '../index.html')).catch(error => {
      dialog.showErrorBox('Hour Of Code nuk u hap', error.message);
      app.quit();
    });
  });
  app.on('window-all-closed', () => app.quit());
}
