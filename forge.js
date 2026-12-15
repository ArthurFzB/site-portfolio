(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement;
const calm = root.classList.contains('calm');
const WA = 'https://wa.me/5581999121882';

const projects = [
  ['cabra-arretado', 'Cabra Arretado', 'Site de barbearia', 'beleza', 'https://cabra-arretado-club.vercel.app'],
  ['alana-acucena', 'Alana Açucena', 'Site de maquiadora', 'beleza', 'https://alana-acucena.vercel.app'],
  ['brasa-burger', 'Brasa Burger', 'Site de hamburgueria', 'comida', 'https://burguer-system.vercel.app'],
  ['salve-no-digital', 'Salve Seu Negócio', 'Página de vendas · desafio', 'loja', 'https://salve-no-digital.vercel.app'],
  ['onix-atelier', 'Ônix Atelier', 'Landing page de salão de beleza', 'beleza', 'https://onix-atelier.vercel.app'],
  ['clinica-salvia', 'Clínica Sálvia', 'Landing page de clínica', 'saude', 'https://clinica-salvia.vercel.app'],
  ['casa-ambar', 'Casa Âmbar', 'Landing page de restaurante', 'comida', 'https://casa-ambar-peach.vercel.app'],
  ['fornalha-burger', 'Fornalha Burger', 'Landing page de hamburgueria', 'comida', 'https://fornalha-burger-two.vercel.app'],
  ['vigor-lab', 'Vigor Lab', 'Landing page de academia', 'saude', 'https://vigor-lab.vercel.app'],
  ['asfalto', 'Asfalto', 'Landing page de streetwear', 'loja', 'https://asfalto-streetwear.vercel.app'],
];

/* ---------- conteúdo gerado ---------- */
const check = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
$('.items').innerHTML = projects.map(([img, name, type, cat, url], i) => `
  <div class="item${i === 0 || i === 9 ? ' wide' : ''}" data-cat="${cat}" data-name="${name}" style="--r:${((i * 37) % 5 - 2) * .6}deg">
    <button aria-pressed="false" aria-label="Marcar ${name}, ${type}"><img src="public/projects/${img}.webp" alt=""></button>
    <div class="tag"><span>${name}</span><a href="${url}" target="_blank" rel="noopener" aria-label="Abrir o site ${name}">abrir</a></div>
    <span class="check" aria-hidden="true">${check}</span>
  </div>`).join('');

/* ---------- carrossel de projetos ---------- */
const fan = $('.fan'), stage = $('.fan-stage'), total = projects.length;
stage.innerHTML = projects.map(([img, name, , , url]) => `<a class="fan-card" href="${url}" target="_blank" rel="noopener" draggable="false"><img src="public/projects/${img}.webp" width="960" height="600" loading="lazy" draggable="false" alt="Tela inicial do site ${name}"></a>`).join('');
$('.fan-dots').innerHTML = projects.map(p => `<button type="button" aria-label="Ver ${p[1]}"></button>`).join('');
const fanCards = [...stage.children], dots = [...$('.fan-dots').children];
let at = 0, dragX = null, dragged = false;
function show(i) {
  at = (i + total) % total;
  fanCards.forEach((card, n) => {
    const o = ((n - at + total + total / 2) % total) - total / 2; // posição em relação ao do meio, dando a volta
    card.style.setProperty('--o', o);
    card.style.setProperty('--abs', Math.abs(o));
    card.classList.toggle('out', Math.abs(o) > 3);
    card.toggleAttribute('data-center', o === 0);
    card.tabIndex = o === 0 ? 0 : -1;
  });
  dots.forEach((dot, n) => dot.setAttribute('aria-current', n === at));
  const [, name, type, , url] = projects[at];
  $('.fan-info h3').textContent = name;
  $('.fan-info p').textContent = `${type} · ${at + 1} de ${total}`;
  $('.fan-info a').href = url;
}
dots.forEach((dot, n) => dot.addEventListener('click', () => show(n)));
$$('.fan-arrow').forEach(b => b.addEventListener('click', () => show(at + Number(b.dataset.dir))));
fan.addEventListener('keydown', e => { const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (dir) { e.preventDefault(); show(at + dir); } });
stage.addEventListener('pointerdown', e => { dragX = e.clientX; dragged = false; });
addEventListener('pointerup', e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX; dragX = null;
  if (Math.abs(dx) > 40) { dragged = true; show(at - Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / 200))); }
});
addEventListener('pointercancel', () => dragX = null);
// clique numa carta do lado traz para o meio; clique na do meio abre o site
fanCards.forEach((card, n) => card.addEventListener('click', e => { if (dragged || n !== at) { e.preventDefault(); if (!dragged) show(n); } }));
show(0);
new IntersectionObserver(([entry], io) => { if (entry.isIntersecting) { fan.classList.add('open'); io.disconnect(); } }, { threshold: .45 }).observe(stage);

const skills = ['Design Web', 'Design UI/UX', 'Figma', 'Framer', 'Adobe XD', 'Photoshop', 'Webflow', 'HTML / CSS', 'JavaScript', 'Animação GSAP', 'SEO Básico'];
$('.skill-list').innerHTML = skills.map(s => `<li>${s}</li>`).join('');

$('.ruler-x').innerHTML = [...Array(11).keys()].map(n => `<b>${n}</b>`).join('');
$('.ruler-y').innerHTML = [...Array(10).keys()].map(n => `<b>${n}</b>`).join('');

$('.to-top').addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));
const toggle = $('.motion-toggle');
if (calm) toggle.textContent = 'Ligar animações';
toggle.addEventListener('click', () => { localStorage.setItem('movimento', calm ? 'sim' : 'nao'); location.reload(); });

/* ---------- menu ---------- */
const burger = $('.burger'), menu = $('#menu');
const toggleMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => toggleMenu(false));

/* ---------- faíscas ---------- */
const sc = $('#sparks'), sx = sc.getContext('2d');
let sparks = [], sparking = false;
function sizeSparks() { sc.width = innerWidth; sc.height = innerHeight; }
function burst(x, y, n = 14, canvas) {
  if (calm) return;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (.08 + Math.random() * .84), v = 3 + Math.random() * 7;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, d: .018 + Math.random() * .03 });
  }
  if (!sparking) { sparking = true; requestAnimationFrame(drawSparks); }
}
function drawSparks() {
  sx.clearRect(0, 0, sc.width, sc.height);
  sx.lineCap = 'round';
  sparks = sparks.filter(p => (p.life -= p.d) > 0);
  for (const p of sparks) {
    p.vy += .32; p.x += p.vx; p.y += p.vy;
    sx.strokeStyle = `rgba(255,${60 + 170 * p.life | 0},${70 + 140 * p.life | 0},${p.life})`;
    sx.lineWidth = 2 * p.life + .4;
    sx.beginPath(); sx.moveTo(p.x, p.y); sx.lineTo(p.x - p.vx * 1.8, p.y - p.vy * 1.8); sx.stroke();
  }
  if (sparks.length) requestAnimationFrame(drawSparks); else sparking = false;
}
sizeSparks();

/* ---------- bancada: filtro e seleção ---------- */
const items = $$('.item'), picker = $('.picker'), pill = $('.pill');
function movePill() {
  const on = $('[aria-pressed=true]', picker);
  pill.style.width = on.offsetWidth + 'px';
  pill.style.transform = `translateX(${on.offsetLeft}px)`;
}
const sweep = () => !calm && window.gsap && gsap.fromTo('.sweep', { left: '-45%' }, { left: '125%', duration: 1.15, ease: 'power2.inOut' });
picker.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', picker).forEach(x => x.setAttribute('aria-pressed', x === b));
  movePill();
  const cat = b.dataset.cat;
  items.forEach(it => it.classList.toggle('off', cat !== 'todos' && it.dataset.cat !== cat));
  if (window.gsap && !calm) gsap.fromTo(items.filter(it => !it.classList.contains('off')), { y: -14 }, { y: 0, stagger: .05, duration: .5, ease: 'back.out(2.4)', clearProps: 'transform' });
  sweep();
});
function updateDock() {
  const names = items.filter(i => i.classList.contains('on')).map(i => i.dataset.name);
  $('.count').textContent = names.length;
  $('.count-label').textContent = names.length === 1 ? 'site' : 'sites';
  $('.picks').textContent = names.length ? names.join(', ') : 'Marque um estilo para pedir o seu.';
  const msg = names.length ? `Olá, Arthur! Gostei do estilo destes sites: ${names.join(', ')}. Quero um para o meu negócio.` : 'Olá, Arthur! Quero falar com você.';
  $('.dock-btn').href = `${WA}?text=${encodeURIComponent(msg)}`;
}
$('.items').addEventListener('click', e => {
  const b = e.target.closest('.item>button'); if (!b) return;
  const on = b.parentElement.classList.toggle('on');
  b.setAttribute('aria-pressed', on);
  updateDock();
  if (on && window.gsap && !calm) gsap.fromTo('.count', { scale: 1.8, color: '#ff2e43' }, { scale: 1, color: '#f6f2f1', duration: .5, display: 'inline-block' });
});
updateDock();
const mat = $('.mat');
mat.addEventListener('pointermove', e => {
  const r = mat.getBoundingClientRect();
  mat.style.setProperty('--mx', e.clientX - r.left + 'px');
  mat.style.setProperty('--my', e.clientY - r.top + 'px');
});
document.fonts.ready.then(movePill);
addEventListener('resize', () => { movePill(); sizeSparks(); });

/* ---------- luz com poeira (WebGL) ---------- */
let reveal = calm ? 1 : 0;
(() => {
  const c = $('#light'), gl = c.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;
  uniform vec2 res,mouse;uniform float t,reveal;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float dust(vec2 p,float s){vec2 g=floor(p*s),f=fract(p*s)-.5;
    vec2 o=vec2(h(g),h(g+7.))-.5;return smoothstep(.07,0.,length(f-o*.7))*step(.82,h(g+3.));}
  void main(){
    vec2 uv=gl_FragCoord.xy/res.y;float a=res.x/res.y;
    vec2 d=normalize(vec2(.55,-1.));vec2 q=uv-vec2(a*.14,1.1);
    float side=abs(q.x*d.y-q.y*d.x),along=dot(q,d);
    float beam=exp(-side*side*(14./(1.+along*1.8)))*smoothstep(1.9,0.,along);
    float haze=.65+.55*n(uv*3.+vec2(t*.05,-t*.03));
    float shaft=1.-.55*exp(-pow((side-.17)*60.,2.));
    vec3 col=vec3(.047,.039,.043);
    col+=vec3(.36,.045,.075)*beam*haze*shaft*reveal;
    float m=exp(-dot(uv-mouse,uv-mouse)*9.);
    col+=vec3(.16,.012,.032)*m*reveal;
    float p=dust(uv+vec2(t*.012,t*.02),14.)+dust(uv*1.3+vec2(-t*.008,t*.012),22.)*.6;
    col+=vec3(1.,.55,.55)*p*(beam*.75+m*.5+.05)*reveal;
    col+=(h(gl_FragCoord.xy+t)-.5)*.022;
    gl_FragColor=vec4(col,1.);}`;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n);
  const uRes = U('res'), uT = U('t'), uM = U('mouse'), uR = U('reveal');
  let mx = .6, my = .6, tx = .6, ty = .6, last = 0;
  const size = () => { c.width = Math.min(innerWidth, 1400); c.height = Math.round(c.width * innerHeight / innerWidth); gl.viewport(0, 0, c.width, c.height); };
  size(); addEventListener('resize', () => { size(); if (calm) draw(0); });
  addEventListener('pointermove', e => { tx = e.clientX / innerHeight; ty = 1 - e.clientY / innerHeight; });
  function draw(ms) {
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    gl.uniform2f(uRes, c.width, c.height); gl.uniform1f(uT, ms / 1000);
    gl.uniform2f(uM, mx, my); gl.uniform1f(uR, reveal * (1 - .68 * Math.min(1, scrollY / innerHeight)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  if (calm) { draw(0); addEventListener('scroll', () => draw(0), { passive: true }); return; }
  (function loop(ms = 0) { if (ms - last > 32) { draw(ms); last = ms; } requestAnimationFrame(loop); })();
})();

/* ---------- rosto ---------- */
const face = $('#face'), fx = face.getContext('2d');
const TOTAL = 120, frames = [];
let current = calm ? 99 : 0;
function drawFace(i = current) {
  current = i;
  let img = frames[i];
  for (let k = 1; (!img || !img.complete || !img.naturalWidth) && k < TOTAL; k++) img = frames[i - k] || frames[i + k];
  if (!img || !img.naturalWidth) return;
  const W = face.width, H = face.height;
  const s = Math.max(W / img.width, H / img.height);
  const w = img.width * s, h = img.height * s;
  fx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
}
function sizeFace() {
  const r = Math.min(devicePixelRatio || 1, 1.5);
  face.width = face.clientWidth * r; face.height = face.clientHeight * r; drawFace();
}
function loadFrames() {
  if (frames.length) return;
  for (let i = 0; i < TOTAL; i++) {
    const im = new Image();
    im.onload = () => { if (Math.abs(i - current) < 2) drawFace(); };
    im.src = `public/frames-hd/frame${String(i + 1).padStart(3, '0')}.webp`;
    frames[i] = im;
  }
}
sizeFace(); addEventListener('resize', sizeFace);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { loadFrames(); o.disconnect(); } }, { rootMargin: '150%' }).observe(face);

/* ---------- sem movimento ou sem GSAP: página parada e completa ---------- */
const done = () => {
  root.classList.remove('splashing'); $('#splash')?.remove();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
};
if (calm || !window.gsap || !window.ScrollTrigger) {
  reveal = 1; done(); movePill(); return;
}
gsap.registerPlugin(ScrollTrigger);

/* ---------- entrada do topo ---------- */
gsap.set('.mask>span', { yPercent: 108 });
gsap.set('.rise', { y: 26, autoAlpha: 0 });
gsap.set('.bench-in', { y: 46, autoAlpha: 0 });
gsap.set(items, { autoAlpha: 0 });
const lightState = { v: 0 };
function heroIn() {
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .to(lightState, { v: 1, duration: 1.8, ease: 'power2.out', onUpdate: () => reveal = lightState.v }, 0)
    .to('.mask>span', { yPercent: 0, duration: 1.1, stagger: .11 }, .05)
    .to('.rise', { y: 0, autoAlpha: 1, duration: .9, stagger: .09 }, .3)
    .to('.bench-in', { y: 0, autoAlpha: 1, duration: 1, stagger: .12, onStart: movePill }, .25)
    .fromTo(items, { y: -60, scale: 1.25, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: .55, stagger: .06, ease: 'back.out(1.7)', clearProps: 'transform,opacity,visibility' }, .65)
    .add(sweep, 1.5);
}

/* ---------- abertura: letras forjadas ---------- */
(() => {
  const splash = $('#splash');
  scrollTo(0, 0);
  const word = $('.splash-word');
  word.innerHTML = [...'Arthur Ferraz.'].map(ch => `<i${ch === '.' ? ' class="dot"' : ''}>${ch === ' ' ? '&nbsp;' : ch}</i>`).join('');
  const letters = $$('i', word);
  const tl = gsap.timeline({ paused: true });
  tl.to('.splash-heat', { opacity: 1, scale: 1, duration: .8, ease: 'power2.out' }, 0)
    .fromTo('.splash-line', { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'expo.out' }, .1);
  letters.forEach((el, i) => {
    const isDot = el.classList.contains('dot');
    const at = .35 + i * .085 + (isDot ? .22 : 0), hit = at + .2;
    tl.set(el, { opacity: 1 }, at)
      .fromTo(el, { y: '-1.5em', scaleX: .9, scaleY: 1.15 }, { y: 0, duration: .2, ease: 'power3.in', immediateRender: false }, at)
      .to(el, { scaleX: 1.18, scaleY: .78, duration: .07 }, hit)
      .to(el, { scaleX: 1, scaleY: 1, duration: .34, ease: 'back.out(3)' }, hit + .07)
      .fromTo(el,
        { color: '#fff1ec', textShadow: '0 0 14px #ffb4a8, 0 0 34px #ff2e43' },
        { color: isDot ? '#ff2e43' : '#f6f2f1', textShadow: '0 0 0px #ffb4a800, 0 0 0px #ff2e4300', duration: 1.1, ease: 'power2.in', immediateRender: false }, hit)
      .call(() => {
        const r = el.getBoundingClientRect();
        burst(r.left + r.width / 2, r.bottom - r.height * .18, isDot ? 46 : 12);
      }, null, hit)
      .fromTo('.splash-heat', { scale: 1.12 }, { scale: 1, duration: .25, immediateRender: false }, hit);
  });
  tl.to('.splash-sub', { opacity: 1, letterSpacing: '.36em', duration: .8, ease: 'expo.out' }, '-=.9');

  let left = false;
  function fly(fast) {
    if (left) return; left = true;
    tl.progress(1, true);
    gsap.set(letters, { opacity: 1, y: 0, scale: 1, textShadow: 'none', color: i => letters[i].classList.contains('dot') ? '#ff2e43' : '#f6f2f1' });
    removeEventListener('keydown', skip);
    const from = word.getBoundingClientRect(), to = $('.nav-logo').getBoundingClientRect();
    const d = fast ? .45 : .95;
    gsap.timeline({ onComplete: done })
      .to(['.splash-line', '.splash-sub', '.splash-heat', '#sparks'], { opacity: 0, duration: d * .4 }, 0)
      .to(word, { x: to.left - from.left, y: to.top + to.height / 2 - from.top - from.height * (to.width / from.width) / 2, scale: to.width / from.width, duration: d, ease: 'expo.inOut' }, 0)
      .to('.splash-bg', { opacity: 0, duration: d * .6, ease: 'power1.inOut' }, d * .4)
      .add(heroIn, d * .45);
  }
  const skip = () => fly(true);
  tl.call(() => fly(false), null, '+=.35');
  splash.addEventListener('pointerdown', skip);
  addEventListener('keydown', skip);
  let started = false;
  const start = () => { if (!started) { started = true; sizeSparks(); tl.play(); } };
  document.fonts.load('800 80px Archivo').then(start, start);
  setTimeout(start, 1200);
})();

/* ---------- rolagem: nada é fixado nem sai do lugar, só entra em cena ---------- */
gsap.to('.hero-copy', { yPercent: -8, autoAlpha: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'bottom 70%', end: 'bottom 15%', scrub: true } });

const frame = { i: 0 };
gsap.to(frame, { i: TOTAL - 1, ease: 'none', onUpdate: () => drawFace(Math.round(frame.i)),
  scrollTrigger: { trigger: '.about', start: 'top 75%', end: 'bottom 85%', scrub: .4 } });

const enter = (targets, trigger, from = {}) => gsap.from(targets, { y: 44, autoAlpha: 0, duration: .8, stagger: .08, ease: 'expo.out', ...from,
  scrollTrigger: { trigger, start: 'top 86%', once: true } });

$$('.block').forEach(b => enter(b.querySelectorAll('h3, p, .stats>div'), b));
enter('.frame', '.about', { y: 70, scale: .95 });
ScrollTrigger.create({ trigger: '.stats', start: 'top 85%', once: true, onEnter: () => $$('.stats dt').forEach(el => {
  const o = { v: 0 };
  gsap.to(o, { v: +el.dataset.count, duration: 1.4, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + (el.dataset.suffix || '') });
}) });

$$('.split').forEach(h => {
  h.setAttribute('aria-label', h.textContent);
  h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span aria-hidden="true" style="display:inline-block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em;vertical-align:top"><span style="display:inline-block">${w.replace('&', '&amp;')}</span></span>`).join(' ');
  gsap.from(h.querySelectorAll('span>span'), { yPercent: 110, duration: .9, stagger: .09, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
});

enter('.fan-info, .fan-nav', '.fan-info');
enter('.cert', '.skills-grid', { scale: .9 });
enter('.skill-list li', '.skills-grid', { y: 24, scale: .8, stagger: .05, ease: 'back.out(1.8)', clearProps: 'transform,opacity,visibility' });

gsap.fromTo('.heat-line i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.line-wrap', start: 'top 85%', end: 'top 40%', scrub: .3 } });
enter('.process li', '.line-wrap', { stagger: .14 });

const quote = $('.words');
quote.innerHTML = quote.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
gsap.from('.words span', { opacity: .15, y: 14, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top 80%', end: 'center 55%', scrub: true } });
enter('.by', '.by');

const title = $('.forge-title');
title.setAttribute('aria-label', title.textContent);
title.innerHTML = title.textContent.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ');
gsap.timeline({ scrollTrigger: { trigger: '.curtain', start: 'top 55%', once: true } })
  .from('.forge-title i', { y: '-.9em', autoAlpha: 0, scaleY: 1.3, duration: .45, stagger: .04, ease: 'back.out(2.2)' }, 0)
  .fromTo('.forge-title i', { color: '#fff1ec', textShadow: '0 0 28px #ff2e43' }, { color: '#f6f2f1', textShadow: '0 0 0px #ff2e4300', duration: 1.1, stagger: .04 }, .2);
enter('.end .lead, .end-main, .end-links', '.curtain', { y: 36 });
gsap.fromTo('.giant', { yPercent: 45, scale: .86 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.curtain', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });

/* ---------- cursor magnético: a bolinha toma o formato do botão e o puxa (só com mouse) ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.createElement('div');
  dot.className = 'cursor';
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(dot);
  const now = { x: 0, y: 0, w: 22, h: 22, r: 11 };
  let mx = 0, my = 0, seen = false, down = false, held = null, px = 0, py = 0;
  const release = () => {
    if (!held) return;
    held.style.transition = 'translate .45s var(--ease)';
    held.style.translate = '';
    held = null; px = py = 0;
  };
  const tick = () => {
    const el = document.elementFromPoint(mx, my)?.closest('a[href], button:not(:disabled)');
    const box = el?.getBoundingClientRect();
    // fotos e cartões grandes não viram bolha: a bolinha só cresce, para não tampar a imagem
    const big = el && (box.width > 420 || box.height > 110 || el.matches('.item, .fan-card'));
    const to = { x: mx, y: my, w: big ? 56 : 22, h: big ? 56 : 22, r: 28 };
    if (el && !big) {
      if (held !== el) { release(); held = el; el.style.transition = ''; }
      const cx = box.left + box.width / 2 - px, cy = box.top + box.height / 2 - py; // centro sem o puxão
      px += ((mx - cx) * .22 - px) * .38;
      py += ((my - cy) * .32 - py) * .38;
      el.style.translate = `${px}px ${py}px`;
      to.x = cx + px + (mx - cx) * .06; to.y = cy + py + (my - cy) * .06;
      to.w = box.width + 12; to.h = box.height + 12;
      to.r = Math.min(to.h / 2, (parseFloat(getComputedStyle(el).borderTopLeftRadius) || 99) + 6);
    } else release();
    for (const k in now) now[k] += (to[k] - now[k]) * (k === 'x' || k === 'y' ? .6 : .38);
    dot.classList.toggle('stuck', !!el && !big);
    dot.classList.toggle('over', !!big);
    dot.style.width = `${now.w}px`; dot.style.height = `${now.h}px`; dot.style.borderRadius = `${now.r}px`;
    dot.style.transform = `translate(${now.x - now.w / 2}px, ${now.y - now.h / 2}px) scale(${down ? .9 : 1})`;
    requestAnimationFrame(tick);
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    root.classList.add('has-cursor');
    if (!seen) { seen = true; now.x = mx; now.y = my; tick(); }
  });
  addEventListener('pointerdown', () => down = true);
  addEventListener('pointerup', () => down = false);
  root.addEventListener('pointerleave', () => root.classList.remove('has-cursor'));
}

addEventListener('load', () => ScrollTrigger.refresh());
})();
