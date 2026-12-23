// Build a Debian/Zorin installer with the system's dpkg-deb, without FPM.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const pkg = require('../package.json');
const builderCli = require.resolve('electron-builder/cli.js');
const templates = path.resolve(path.dirname(require.resolve('app-builder-lib/package.json')), 'templates/linux');
const executable = 'hour-of-code';
const product = 'Hour Of Code';
const run = (command, args) => execFileSync(command, args, {cwd:root, stdio:'inherit'});

run(process.execPath, [builderCli, '--linux', '--dir', '--x64', '--publish', 'never', ...process.argv.slice(2)]);
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'hour-of-code-deb-'));
try {
  const write = (name, content, mode = 0o644) => {
    const target = path.join(stage, name);
    fs.mkdirSync(path.dirname(target), {recursive:true});
    fs.writeFileSync(target, content, {mode});
  };
  const appDir = path.join(stage, 'opt', product);
  fs.mkdirSync(path.dirname(appDir), {recursive:true});
  fs.cpSync(path.join(root, 'dist/linux-unpacked'), appDir, {recursive:true});
  fs.chmodSync(path.join(appDir, executable), 0o755);
  fs.chmodSync(path.join(appDir, 'chrome-sandbox'), 0o755);
  const template = name => fs.readFileSync(path.join(templates, name), 'utf8')
    .replaceAll('${executable}', executable).replaceAll('${sanitizedProductName}', product);
  write(`opt/${product}/resources/apparmor-profile`, template('apparmor-profile.tpl'));
  write('DEBIAN/postinst', template('after-install.tpl'), 0o755);
  write('DEBIAN/postrm', template('after-remove.tpl'), 0o755);
  const installedSize = Math.ceil(Number(execFileSync('du', ['-sk', appDir], {encoding:'utf8'}).split(/\s/)[0]));
  write('DEBIAN/control', `Package: ${pkg.name}
Version: ${pkg.version}
Architecture: amd64
Maintainer: Digital School
Section: education
Priority: optional
Installed-Size: ${installedSize}
Depends: libgtk-3-0, libnotify4, libnss3, libxss1, libxtst6, xdg-utils, libatspi2.0-0, libuuid1, libsecret-1-0, libgbm1, libasound2 | libasound2t64
Description: ${pkg.description}
 Loje edukative per programim qe punon pa internet.
`);
  write(`usr/share/applications/${executable}.desktop`, `[Desktop Entry]
Name=${product}
Comment=Lojë edukative për programim — Digital School
Exec="/opt/${product}/${executable}" %U
Terminal=false
Type=Application
Icon=${executable}
Categories=Education;
StartupWMClass=${executable}
`);
  write(`usr/share/pixmaps/${executable}.png`, fs.readFileSync(path.join(root, 'assets/school-logo.png')));
  const output = path.join(root, 'dist', `Hour-Of-Code-${pkg.version}-x64.deb`);
  run('dpkg-deb', ['--root-owner-group', '-Zxz', '-z6', '--threads-max=2', '--build', stage, output]);
  console.log(`Linux installer: ${output}`);
} finally {
  fs.rmSync(stage, {recursive:true, force:true});
}
