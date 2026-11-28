const planets = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
buildLesson('he-mat-troi', ['sun', ...planets],
 (space, body) => drawSolarSystem3D(space, body, planets), 'sun');

buildLesson('mat-troi-mat-trang-trai-dat', ['sun','earth','moon'], (space, body, orbit) => {
 body('sun', space, 'clamp(40px, 9vw, 70px)', true);
 const earthTrack = orbit(space, '58%', 32, .9);
 const system = make('div', '', earthTrack);
 system.style.cssText = 'position:absolute;left:100%;top:50%;width:62%;aspect-ratio:1;translate:-50% -50%;pointer-events:none';
 body('earth', system, '28px', true);
 body('moon', orbit(system, '64%', 7, .15), '13px');
}, 'earth');
