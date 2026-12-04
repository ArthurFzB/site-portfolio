// Melhorias visuais. Não muda nenhum texto nem dado do site.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const comMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const raiz = document.documentElement;

  /* barra de progresso no topo */
  const topo = $('.navbar');
  const fio = document.createElement('span');
  fio.className = 'fio';
  fio.setAttribute('aria-hidden', 'true');
  topo.append(fio);

  const lista = $('.process-list');
  const passos = $$('.process-item');
  function rolar() {
    const sobra = raiz.scrollHeight - innerHeight;
    fio.style.transform = `scaleX(${sobra > 0 ? Math.min(1, scrollY / sobra) : 0})`;
    topo.classList.toggle('rolou', scrollY > 40);
    if (!lista) return;
    const r = lista.getBoundingClientRect();
    const cheio = calmo ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.78 - r.top) / r.height));
    lista.style.setProperty('--cheio', cheio);
    passos.forEach((p) => p.classList.toggle('aceso', p.getBoundingClientRect().top - r.top <= r.height * cheio - 8));
  }
  addEventListener('scroll', rolar, { passive: true });
  addEventListener('resize', rolar);
  rolar();

  if (calmo) return;

  /* blocos entram conforme aparecem, cada grupo de um lado */
  const entradas = [
    ['.section-header', '-40px', '0px', 0],
    ['.project-card', '0px', '60px', 0.12],
    ['.col-box', '0px', '50px', 0.14],
    ['.contact-left', '-60px', '0px', 0],
    ['.contact-item', '60px', '0px', 0.09]
  ];
  const olho = new IntersectionObserver((itens) => {
    itens.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visto');
      olho.unobserve(e.target);
      // depois de entrar, o atraso não deve valer para o mouse
      setTimeout(() => e.target.style.setProperty('--espera', '0s'), 1600);
    });
  }, { threshold: 0.12 });
  $$('.skill-tag').forEach((t, i) => t.style.setProperty('--n', i));
  entradas.forEach(([sel, x, y, passo]) => $$(sel).forEach((el, i) => {
    el.classList.add('surge');
    el.style.setProperty('--de-x', innerWidth > 1024 ? x : '0px'); // no celular não empurra a tela para o lado
    el.style.setProperty('--de-y', y);
    el.style.setProperty('--espera', `${i * passo}s`);
    olho.observe(el);
  }));
  raiz.classList.add('vai');

  /* números sobem até o valor que já está escrito */
  $$('.stat-number').forEach((el) => {
    const final = el.textContent;
    const alvo = parseInt(final, 10);
    const sufixo = final.replace(/^\s*\d+/, '');
    if (!alvo) return;
    const inicio = performance.now() + 1100;
    el.textContent = `0${sufixo}`;
    const passo = (t) => {
      const p = Math.min(1, Math.max(0, (t - inicio) / 1400));
      el.textContent = p < 1 ? `${Math.round(alvo * (1 - Math.pow(1 - p, 3)))}${sufixo}` : final;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  });

  /* luz que segue o mouse e inclinação 3D dos cartões */
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  if (comMouse) {
    $$('.project-card, .col-box').forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--px', `${x * 100}%`);
        c.style.setProperty('--py', `${y * 100}%`);
        if (c.classList.contains('project-card')) {
          c.style.setProperty('--rx', `${(0.5 - y) * 9}deg`);
          c.style.setProperty('--ry', `${(x - 0.5) * 11}deg`);
        }
      });
      c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
    });
    addEventListener('pointermove', (e) => {
      mouse.x = (e.clientX / innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  /* brasas em profundidade entre o rosto e o conteúdo */
  const tela = document.createElement('canvas');
  tela.id = 'brasas';
  tela.setAttribute('aria-hidden', 'true');
  $('.canvas-container').after(tela);
  const c = tela.getContext('2d');
  const brasa = document.createElement('canvas');
  brasa.width = brasa.height = 64;
  const b = brasa.getContext('2d');
  const g = b.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,190,180,1)');
  g.addColorStop(0.18, 'rgba(255,55,70,.85)');
  g.addColorStop(1, 'rgba(230,25,36,0)');
  b.fillStyle = g;
  b.fillRect(0, 0, 64, 64);
  const pontos = Array.from({ length: innerWidth < 700 ? 22 : 60 }, () => ({
    x: Math.random(), y: Math.random(), z: 0.15 + Math.random() * 0.85, fase: Math.random() * 6.28
  }));
  function medir() {
    const r = 1;
    tela.width = innerWidth * r;
    tela.height = innerHeight * r;
    c.setTransform(r, 0, 0, r, 0, 0);
  }
  addEventListener('resize', medir);
  medir();

  let antes = performance.now();
  let soma = 0, vezes = 0;
  function quadro(t) {
    const intervalo = t - antes;
    const dt = Math.min(0.05, intervalo / 1000);
    antes = t;
    // se o aparelho não estiver dando conta, desliga os efeitos mais pesados
    if (intervalo < 250) { soma += intervalo; vezes++; }
    if (vezes === 60) {
      if (soma / vezes > 30 && t > 3000) { raiz.classList.add('leve'); tela.remove(); return; }
      soma = vezes = 0;
    }
    mouse.sx += (mouse.x - mouse.sx) * 0.06;
    mouse.sy += (mouse.y - mouse.sy) * 0.06;
    if (comMouse && Math.abs(mouse.x - mouse.sx) + Math.abs(mouse.y - mouse.sy) > 0.002) {
      raiz.style.setProperty('--mx', mouse.sx.toFixed(3));
      raiz.style.setProperty('--my', mouse.sy.toFixed(3));
    }
    c.clearRect(0, 0, innerWidth, innerHeight);
    c.globalCompositeOperation = 'lighter';
    const H = innerHeight + 80;
    pontos.forEach((p) => {
      p.y -= dt * (0.012 + p.z * 0.03);
      const y = ((((p.y * H - scrollY * p.z * 0.35) % H) + H) % H) - 40;
      const x = p.x * innerWidth + Math.sin(t / 1800 + p.fase) * 18 * p.z - mouse.sx * 34 * p.z;
      const tam = 3 + p.z * p.z * 15;
      c.globalAlpha = 0.14 + p.z * 0.42;
      c.drawImage(brasa, x - tam / 2, y - mouse.sy * 20 * p.z - tam / 2, tam, tam);
    });
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();
