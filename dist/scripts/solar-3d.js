function paintSpace(context, size) {
 let seed = 6143;
 function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
 }
 const colors = ['#e5edff', '#b6d1ff', '#fff1d9', '#fcfcff'];

 for (let i = 0; i < 2200; i++) {
  const x = random() * size;
  const spread = (random() + random() + random() - 1.5) * size * .25;
  const y = size * .72 - x * .51 + spread;
  context.globalAlpha = .035 + random() * .14;
  context.fillStyle = colors[i % colors.length];
  context.fillRect(x, y, .6, .6);
 }

 for (let i = 0; i < 360; i++) {
  const x = random() * size;
  const y = random() * size;
  const bright = i % 23 === 0;
  const radius = bright ? 1 + random() * .65 : .2 + random() * .64;
  context.fillStyle = colors[i % colors.length];
  if (bright) {
   context.globalAlpha = .15;
   context.fillRect(x - radius * 3, y - .25, radius * 6, .5);
   context.fillRect(x - .25, y - radius * 3, .5, radius * 6);
  }
  context.globalAlpha = bright ? .9 : .2 + random() * .62;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
 }
 context.globalAlpha = 1;
}

function drawSolarSystem3D(space, body, planets) {
 const diameter = 640;
 const half = diameter / 2;
 const fullTurn = Math.PI * 2;
 const defaultTilt = 1.12;
 const backdrop = make('canvas', 'space-backdrop', space);
 backdrop.width = backdrop.height = diameter;
 backdrop.setAttribute('aria-hidden', 'true');
 const backdropContext = backdrop.getContext('2d');
 if (backdropContext) paintSpace(backdropContext, diameter);
 const canvas = make('canvas', '', space);
 canvas.width = canvas.height = diameter;
 canvas.setAttribute('aria-hidden', 'true');
 const context = canvas.getContext('2d');
 const sun = body('sun', space, 'clamp(28px, 6vw, 54px)', true);
 const sizes = [10, 14, 16, 12, 30, 25, 19, 18];
 const phases = [.58, .21, .83, .48, .10, .68, .33, .91];
 const inclinations = [.12, -.06, 0, .03, -.02, .04, -.01, .03];
 const orbits = planets.map((key, index) => ({
  button: body(key, space, sizes[index] + 'px', true),
  radius: 52 + index * 30,
  phase: phases[index],
  period: 13 + index * 7,
  inclination: inclinations[index]
 }));
 let azimuth = 0;
 let tilt = defaultTilt;
 let paused = false;
 let visible = false;
 let animationFrame = null;
 let lastTime = null;
 let elapsed = 0;
 let drag = null;

 function render(updateOrbits = false) {
  const cosAzimuth = Math.cos(azimuth);
  const sinAzimuth = Math.sin(azimuth);
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);

  function project(angle, orbit) {
   const x = Math.cos(angle) * orbit.radius;
   const distance = Math.sin(angle) * orbit.radius;
   const y = distance * Math.sin(orbit.inclination);
   const z = distance * Math.cos(orbit.inclination);
   const across = x * cosAzimuth - z * sinAzimuth;
   const away = x * sinAzimuth + z * cosAzimuth;
   const up = y * sinTilt + away * cosTilt;
   const depth = away * sinTilt - y * cosTilt;
   const scale = 850 / (850 - depth);
   return { x: half + across * scale, y: half + up * scale, depth, scale };
  }

  if (context && updateOrbits) {
   context.clearRect(0, 0, diameter, diameter);
   context.strokeStyle = '#b6cef75e';
   context.lineWidth = .9;
   for (const orbit of orbits) {
    const start = project(0, orbit);
    context.beginPath();
    context.moveTo(start.x, start.y);
    for (let step = 1; step <= 96; step++) {
     const point = project(fullTurn * step / 96, orbit);
     context.lineTo(point.x, point.y);
    }
    context.closePath();
    context.stroke();
   }
  }

  sun.style.zIndex = String(half);
  for (const orbit of orbits) {
   const point = project(fullTurn * (orbit.phase + elapsed / orbit.period), orbit);
   const style = orbit.button.style;
   style.left = (100 * point.x / diameter) + '%';
   style.top = (100 * point.y / diameter) + '%';
   style.zIndex = String(Math.round(half + point.depth));
   style.setProperty('--depth-scale', point.scale);
   const offset = Math.hypot(point.x - half, point.y - half) || 1;
   style.setProperty('--light-x', (50 + 23 * (half - point.x) / offset) + '%');
   style.setProperty('--light-y', (50 + 23 * (half - point.y) / offset) + '%');
  }
 }

 function tick(time) {
  animationFrame = null;
  if (lastTime !== null) elapsed += Math.min(time - lastTime, 100) / 1000;
  lastTime = time;
  render();
  updateAnimation();
 }

 function updateAnimation() {
  if (visible && !paused) {
   if (animationFrame === null) animationFrame = requestAnimationFrame(tick);
  } else {
   if (animationFrame !== null) cancelAnimationFrame(animationFrame);
   animationFrame = lastTime = null;
  }
 }

 function changeTilt(delta) {
  tilt = Math.min(1.46, Math.max(0, tilt + delta));
 }

 space.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
 });
 space.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!space.hasPointerCapture(drag.id)) {
   if (Math.hypot(dx, dy) < 5) return;
   space.setPointerCapture(drag.id);
   space.classList.add('dragging');
  }
  azimuth = (azimuth + dx * .009) % fullTurn;
  changeTilt(dy * .008);
  drag.x = event.clientX;
  drag.y = event.clientY;
  render(true);
 });
 function finishDrag(event) {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  space.classList.remove('dragging');
 }
 window.addEventListener('pointerup', finishDrag);
 window.addEventListener('pointercancel', finishDrag);
 space.addEventListener('lostpointercapture', finishDrag);

 for (const button of space.parentElement.querySelectorAll('[data-view]')) {
  button.addEventListener('click', () => {
   if (button.dataset.view === 'reset') {
    tilt = defaultTilt;
    azimuth = 0;
   } else {
    changeTilt(button.dataset.view === 'tilt-up' ? -.16 : .16);
   }
   render(true);
  });
 }

 const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateAnimation();
 });
 observer.observe(space);
 render(true);
 return value => {
  paused = value;
  updateAnimation();
 };
}
