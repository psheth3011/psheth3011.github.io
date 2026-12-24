import { links, projects, jobs } from './content.js';
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------------------------------------------------------------- content
document.getElementById('work').hidden = document.getElementById('worklink').hidden = !projects.length;
for (const p of projects) {
  const shot = p.image && el('div', { className: 'shot' }, el('img', { src: p.image, alt: p.alt || '', width: 1211, height: 908 }));
  const go = [[p.demo, 'Open the project'], [p.code, 'View the code']].filter(x => x[0]).map(([href, t]) => el('a', { href, textContent: t }));
  document.getElementById('projects').append(el('article', { className: 'project' }, shot,
    el('div', { className: 'text' }, el('h3', { textContent: p.title }), el('p', { textContent: p.summary }),
      el('ul', {}, ...p.points.map(t => el('li', { textContent: t }))), p.tools && el('p', { className: 'tools', textContent: p.tools }),
      go.length ? el('div', { className: 'go' }, ...go) : null),
    p.stats?.length ? el('div', { className: 'stats' }, ...p.stats.map(([n, t]) => el('p', {}, el('strong', { textContent: n }), el('span', { textContent: t })))) : null));
  if (shot && !calm) {
    shot.onpointermove = e => { const r = shot.getBoundingClientRect();
      shot.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 14}deg`); shot.style.setProperty('--rx', `${(.5 - (e.clientY - r.top) / r.height) * 10}deg`); };
    shot.onpointerleave = () => { shot.style.removeProperty('--ry'); shot.style.removeProperty('--rx'); };
  }
}
document.getElementById('experience').hidden = !jobs.length;
for (const j of jobs) document.getElementById('jobs').append(el('article', { className: 'job' },
  el('p', { className: 'when', textContent: j.dates }),
  el('div', {}, el('h3', { textContent: j.role }), el('p', { className: 'where', textContent: j.place }), el('ul', {}, ...j.points.map(t => el('li', { textContent: t }))))));
const contact = [['Email', links.email && `mailto:${links.email}`], ['LinkedIn', links.linkedin], ['GitHub', links.github], ['Resume', links.resume]].filter(x => x[1]);
if (contact.length) {
  document.getElementById('contact').hidden = false;
  document.getElementById('contactlinks').append(...contact.map(([textContent, href]) => el('a', { textContent, href })));
  document.getElementById('navlinks').append(el('a', { textContent: 'Contact', href: '#contact' }));
}

// ---------------------------------------------------------------- 3D: tangled threads straighten into one line as you scroll
async function threads() {
  const T = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');
  const canvas = document.getElementById('field'), stage = canvas.parentElement, hero = stage.parentElement;
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 100), DIST = 20;
  cam.position.z = DIST;

  // One flat strip per thread; the shader bends it into place and shades it like a round cord.
  const SEG = 420, COUNT = 46, strip = new Float32Array((SEG + 1) * 6), index = [], seed = new Float32Array(COUNT * 4), lead = new Float32Array(COUNT);
  for (let i = 0; i <= SEG; i++) {
    strip.set([i / SEG, -1, 0, i / SEG, 1, 0], i * 6);
    if (i < SEG) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  let r = 11; const rand = () => (r = r * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < COUNT; i++) seed.set([rand() * 6.28, rand() * 6.28, rand(), rand()], i * 4);
  lead[0] = 1;                                                                   // the orange thread
  const geo = new T.InstancedBufferGeometry(); geo.instanceCount = COUNT; geo.setIndex(index);
  geo.setAttribute('position', new T.BufferAttribute(strip, 3));
  geo.setAttribute('seed', new T.InstancedBufferAttribute(seed, 4)); geo.setAttribute('lead', new T.InstancedBufferAttribute(lead, 1));

  const U = { t: { value: 0 }, front: { value: 1.45 }, mouse: { value: -9 }, extent: { value: new T.Vector2() }, res: { value: new T.Vector2() }, px: { value: 1 } };
  scene.add(Object.assign(new T.Mesh(geo, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide,
    vertexShader: `uniform float t,front,mouse,px;uniform vec2 extent,res;attribute vec4 seed;attribute float lead;varying float side,depth,hot;
      vec3 at(float u){
        float m=1.-smoothstep(front-.5,front,u);
        m*=1.-.8*exp(-pow((u-mouse)*8.,2.));
        float q=u*extent.x*1.44,a=1.+seed.z*.9,b=2.1+seed.w*1.3;
        float y=.5*sin(q*a*.55+seed.x+t*.22)+.32*sin(q*b*.6+seed.y-t*.17)+.18*sin(q*2.9+seed.x*3.+t*.12);
        float z=.6*cos(q*a*.6+seed.y+t*.19)+.4*sin(q*b*.55+seed.x-t*.14);
        float loop=cos(q*b*.6+seed.y-t*.17)*.75+cos(q*a*.8+seed.x*2.)*.5;
        return vec3((u*2.-1.)*extent.x*1.4+loop*m*min(1.,extent.x*.16),
          extent.y*(-.53+.05*(u-.5)+m*(y*.36+(seed.z-.5)*.14)),z*3.2*m+lead*.25);}
      void main(){
        vec4 p=projectionMatrix*modelViewMatrix*vec4(at(position.x),1.),n=projectionMatrix*modelViewMatrix*vec4(at(position.x+.0012),1.);
        vec2 d=(n.xy/n.w-p.xy/p.w)*res;d=length(d)>1e-5?normalize(d):vec2(1.,0.);
        float w=mix(1.5,3.6,lead)*px*20./p.w;
        p.xy+=vec2(-d.y,d.x)*position.y*w*2./res*p.w;
        side=position.y;hot=lead;depth=p.w;gl_Position=p;}`,
    fragmentShader: `varying float side,depth,hot;
      void main(){float l=.62+.38*sqrt(max(0.,1.-side*side))+.12*side;
        vec3 far=vec3(.23,.42,.36),near=vec3(.86,.94,.88);
        vec3 c=mix(mix(near,far,smoothstep(17.5,23.,depth)),vec3(1.,.6,.24),hot);
        gl_FragColor=vec4(c*l,1.);}` })), { frustumCulled: false }));

  let w = 0, h = 0, aim = -9;
  stage.addEventListener('pointermove', e => { aim = ((e.clientX / w * 2 - 1) / 1.4 + 1) / 2; if (U.mouse.value < -1) U.mouse.value = aim; });
  stage.addEventListener('pointerleave', () => { aim = U.mouse.value = -9; });
  const start = performance.now();
  const draw = now => {
    if (!calm) requestAnimationFrame(draw);
    if (!calm && (document.hidden || scrollY > hero.offsetHeight)) return;
    if (w !== stage.clientWidth || h !== stage.clientHeight) {
      w = stage.clientWidth; h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      const y = Math.tan(cam.fov * Math.PI / 360) * DIST; U.extent.value.set(y * w / h, y);
      U.px.value = renderer.getPixelRatio() * (w < 700 ? .8 : 1); U.res.value.set(w, h).multiplyScalar(renderer.getPixelRatio());
    }
    const t = Math.max(now - start, 0) / 1000, ease = calm ? 1 : 1 - Math.pow(1 - Math.min(t / 2.6, 1), 3);
    const scrolled = calm ? 0 : Math.min(scrollY / Math.max(hero.offsetHeight - h, 1) / .85, 1);
    U.t.value = calm ? 0 : t;
    U.front.value = (1.45 - .67 * ease) * (1 - scrolled) - .06 * scrolled;        // everything right of this point is straight
    U.mouse.value += (aim - U.mouse.value) * .1;
    renderer.render(scene, cam);
  };
  requestAnimationFrame(draw);
  if (calm) addEventListener('resize', () => requestAnimationFrame(draw));
}
threads().catch(e => console.warn('3D view unavailable:', e));
