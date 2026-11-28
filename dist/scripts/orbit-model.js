const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
function make(tag, className, parent) {
 const node = document.createElement(tag);
 node.className = className;
 parent.append(node);
 return node;
}

function buildLesson(id, keys, draw, initial) {
 const lesson = document.getElementById(id);
 const space = lesson.querySelector('.space');
 const list = lesson.querySelector('.body-list');
 const info = lesson.querySelector('.info');
 const details = info.closest('dialog');
 const buttons = [];
 const starCount = space.classList.contains('solar-3d') ? 0 : 100;
 for (let i = 0; i < starCount; i++) {
  const star = make('i', 'star', space);
  star.style.left = ((i * 137.51) % 100) + '%';
  star.style.top = ((i * i * 19.37) % 100) + '%';
  star.style.opacity = 0.15 + (i % 7) / 12;
 }
 function select(key) {
  const [name, color, kind, description, period] = objects[key];
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.key === key));
  const label = key === 'moon' ? 'Một vòng quanh Trái Đất' : 'Một vòng quanh Mặt Trời';
  info.innerHTML = '<span class="swatch" style="--color:' + color + '" aria-hidden="true"></span><h2>' + name + '</h2><p class="kicker">' + kind + '</p><p>' + description + '</p>' + (period ? '<dl><dt>' + label + '</dt><dd>Khoảng ' + period + '</dd></dl>' : '');
 }
 function register(button, key) {
  button.type = 'button';
  button.dataset.key = key;
  button.style.setProperty('--color', objects[key][1]);
  if (details) button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
   select(key);
   if (details) {
    details.setAttribute('aria-label', objects[key][0]);
    details.showModal();
   }
  });
  buttons.push(button);
 }
 for (const key of keys) {
  const button = make('button', '', list);
  make('span', 'swatch', button).setAttribute('aria-hidden', 'true');
  button.append(objects[key][0]);
  register(button, key);
 }
 function body(key, parent, size, center = false) {
  const button = make('button', 'body ' + (center ? 'center ' : '') + (key === 'saturn' ? 'rings' : key === 'sun' ? 'sun' : ''), parent);
  button.style.setProperty('--size', size);
  button.setAttribute('aria-label', objects[key][0]);
  button.title = objects[key][0];
  make('span', 'sphere', button).setAttribute('aria-hidden', 'true');
  register(button, key);
  return button;
 }
 function orbit(parent, diameter, seconds, phase = 0) {
  const ring = make('div', 'orbit', parent);
  const track = make('div', 'track', parent);
  ring.style.setProperty('--diameter', diameter);
  track.style.setProperty('--diameter', diameter);
  track.style.setProperty('--period', seconds + 's');
  track.style.setProperty('--delay', -seconds * phase + 's');
  return track;
 }
 const setModelPaused = draw(space, body, orbit);
 select(initial);
 const pause = lesson.querySelector('[data-pause]');
 function setPaused(paused) {
  space.classList.toggle('paused', paused);
  setModelPaused?.(paused);
  pause.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
 }
 setPaused(motionPreference.matches);
 pause.addEventListener('click', () => setPaused(!space.classList.contains('paused')));
 motionPreference.addEventListener('change', event => setPaused(event.matches));
}
