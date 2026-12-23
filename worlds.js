// Each mission has its own environment and a clearly marked obstacle.
const worlds = {
  forest: {name: 'Baza robotike', obstacle: 'Gjenerator elektrik', shape: 'generator'},
  farm: {name: 'Çatitë e qytetit', obstacle: 'Kuti transporti', shape: 'crate'},
  space: {name: 'Sipërfaqja e Marsit', obstacle: 'Shkëmb hapësinor', shape: 'asteroid'},
  ocean: {name: 'Stacioni nënujor', obstacle: 'Shkëmb nënujor', shape: 'reef'},
  castle: {name: 'Rrjeti i sigurisë', obstacle: 'Firewall i mbyllur', shape: 'firewall'},
  jungle: {name: 'Fabrika automatike', obstacle: 'Mekanizëm në punë', shape: 'machine'},
  ice: {name: 'Laboratori i të dhënave', obstacle: 'Server i zënë', shape: 'server'},
  desert: {name: 'Zona e sensorëve', obstacle: 'Fushë elektrike', shape: 'electric'},
  city: {name: 'Qyteti inteligjent', obstacle: 'Barrierë rrugore', shape: 'barrier'},
  final: {name: 'Qendra e inteligjencës artificiale', obstacle: 'Nyje e bllokuar', shape: 'node'}
};

function worldObstacle(shape) {
  const art = {
    generator: '<rect x="12" y="15" width="40" height="35" rx="7" fill="#304b77" stroke="#a6c7ff" stroke-width="2"/><rect x="17" y="20" width="30" height="23" rx="3" fill="#162a50"/><path d="M35 19L25 33H33L29 45L42 29H34Z" fill="#ffda66"/><path d="M21 51V55M43 51V55" stroke="#89a9d7" stroke-width="4"/>',
    crate: '<path d="M10 20L31 10L54 20V46L32 57L10 45Z" fill="#ecaa56" stroke="#714d32" stroke-width="2"/><path d="M10 20L32 31L54 20M32 31V57" fill="none" stroke="#996236" stroke-width="2"/><path d="M23 14L45 24V36L38 40V28L17 18Z" fill="#ffe0a0"/><path d="M16 34L25 39M16 40L25 45" stroke="#996236" stroke-width="2"/>',
    asteroid: '<path d="M11 26L22 12L42 10L55 25L51 45L35 55L14 46Z" fill="#9b706a" stroke="#e4aca0" stroke-width="2"/><path d="M22 12L27 31L11 26M27 31L35 55M27 31L55 25" fill="none" stroke="#654952" stroke-width="2"/><ellipse cx="39" cy="23" rx="6" ry="5" fill="#654952"/><ellipse cx="21" cy="41" rx="4" ry="3" fill="#704f54"/>',
    reef: '<path d="M9 49L16 29L29 21L39 28L47 22L56 49Z" fill="#367d8b" stroke="#8dcbd1" stroke-width="2"/><path d="M26 49V27M26 38L19 33M26 34L34 27" stroke="#fc929f" stroke-width="4" stroke-linecap="round"/><path d="M42 49V35L49 30" stroke="#f7c46b" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="17" r="3" fill="#a6e5f4"/><circle cx="48" cy="12" r="2" fill="#a6e5f4"/>',
    firewall: '<path d="M32 7L53 16V32Q51 47 32 57Q13 47 11 32V16Z" fill="#552b72" stroke="#eb94ff" stroke-width="2"/><rect x="23" y="28" width="18" height="16" rx="3" fill="#ff6783"/><path d="M26 28V23A6 6 0 0 1 38 23V28" fill="none" stroke="#ffd7e2" stroke-width="3"/><path d="M32 34V39" stroke="#552b72" stroke-width="3"/>',
    machine: '<rect x="9" y="14" width="46" height="38" rx="5" fill="#4e535d" stroke="#ced4de" stroke-width="2"/><path d="M10 45H54" stroke="#f6ba45" stroke-width="5"/><path d="M14 45L19 49M27 45L32 49M40 45L45 49" stroke="#353d49" stroke-width="4"/><path d="M32 19V23M32 37V41M21 30H25M39 30H43M24 22L27 25M37 35L40 38M24 38L27 35M37 25L40 22" stroke="#ffce70" stroke-width="5"/><circle cx="32" cy="30" r="9" fill="#e88c41"/><circle cx="32" cy="30" r="4" fill="#48505d"/>',
    server: '<rect x="14" y="9" width="36" height="47" rx="5" fill="#bfd4e6" stroke="#487998" stroke-width="2"/><rect x="19" y="14" width="26" height="10" rx="2" fill="#284b64"/><rect x="19" y="28" width="26" height="10" rx="2" fill="#284b64"/><rect x="19" y="42" width="26" height="9" rx="2" fill="#284b64"/><path d="M24 19H34M24 33H34M24 46H34" stroke="#7fcce9" stroke-width="2"/><circle cx="40" cy="19" r="2" fill="#ff7e80"/><circle cx="40" cy="33" r="2" fill="#ff7e80"/><circle cx="40" cy="46" r="2" fill="#ff7e80"/>',
    electric: '<path d="M13 51V20M51 51V20" stroke="#6a5251" stroke-width="6"/><circle cx="13" cy="18" r="6" fill="#ffc168" stroke="#f5e0ac" stroke-width="2"/><circle cx="51" cy="18" r="6" fill="#ffc168" stroke="#f5e0ac" stroke-width="2"/><path d="M15 30L24 23L27 37L35 25L39 39L49 31" fill="none" stroke="#fff07c" stroke-width="4" stroke-linejoin="round"/><path d="M8 53H19M45 53H56" stroke="#bda091" stroke-width="5"/>',
    barrier: '<path d="M17 40V55M47 40V55" stroke="#9badc2" stroke-width="5"/><rect x="7" y="21" width="50" height="22" rx="3" fill="#ffd469" stroke="#495366" stroke-width="2"/><path d="M10 22L22 42M24 22L36 42M38 22L50 42" stroke="#4a4f60" stroke-width="7"/><circle cx="15" cy="16" r="4" fill="#ff9570"/><circle cx="49" cy="16" r="4" fill="#ff9570"/>',
    node: '<path d="M12 23L32 11L52 23V45L32 56L12 45Z" fill="#542957" stroke="#f4a3d9" stroke-width="2"/><path d="M12 23L32 35L52 23M32 35V56" fill="none" stroke="#a865a4" stroke-width="2"/><path d="M25 21L39 30M39 21L25 30" stroke="#ff818f" stroke-width="4" stroke-linecap="round"/><path d="M4 34H10M54 34H60M32 2V8" stroke="#ee8dc4" stroke-width="3"/>'
  };
  return `<span class="obstacleIcon" aria-hidden="true"><svg viewBox="0 0 64 64">${art[shape]}</svg></span>`;
}
