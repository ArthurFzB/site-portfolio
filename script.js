// Canvas Scroll Animation Engine with Progressive Frame Loading

const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

// Configurações dos Frames
const TOTAL_FRAMES = 120; // 120 frames gerados a partir do vídeo
const PRELOAD_COUNT = 15;  // Preload prioritário das primeiras 15 imagens
const FRAME_PATH = (index) => `public/frames-hd/frame${String(index).padStart(3, '0')}.webp`;

const images = [];
const frameState = {
  currentFrame: 0,
  targetFrame: 0
};

// Redimensionamento do Canvas para ocupar a tela e manter proporção (cover)
function resizeCanvas() {
  const r = Math.min(window.devicePixelRatio || 1, window.innerWidth < 1025 ? 1.25 : 1.5);
  canvas.width = Math.round(window.innerWidth * r);
  canvas.height = Math.round(window.innerHeight * r);
  renderFrame(frameState.currentFrame);
}

const pronta = (img) => img && img.complete && img.naturalWidth > 0;

function pintar(img) {
  const ratio = Math.max(canvas.width / img.width, canvas.height / img.height); // Object-fit cover
  const w = img.width * ratio;
  const h = img.height * ratio;
  ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
}

// Desenha o quadro e mistura com o próximo, para o movimento não dar saltos
function renderFrame(posicao) {
  let base = Math.floor(posicao);
  while (base > 0 && !pronta(images[base])) base--;
  if (!pronta(images[base])) return;
  ctx.globalAlpha = 1;
  pintar(images[base]);
  const resto = posicao - base;
  // em rolagem rápida a mistura não aparece, e em aparelho lento ela pesa: nesses casos desenha um quadro só
  const calmo = Math.abs(frameState.targetFrame - posicao) < 3 && !document.documentElement.classList.contains('leve');
  if (calmo && resto > 0.02 && resto < 1 && pronta(images[base + 1])) {
    ctx.globalAlpha = resto;
    pintar(images[base + 1]);
    ctx.globalAlpha = 1;
  }
}

// Carregamento inicial inteligente (Preload rápido dos primeiros frames, depois lazy load do restante)
function initFrames() {
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    images.push(img);
  }

  let preloaded = 0;
  for (let i = 0; i < Math.min(PRELOAD_COUNT, TOTAL_FRAMES); i++) {
    images[i].src = FRAME_PATH(i + 1);
    images[i].onload = () => {
      preloaded++;
      if (i === 0) renderFrame(frameState.currentFrame);
      
      if (preloaded === Math.min(PRELOAD_COUNT, TOTAL_FRAMES)) {
        loadRemainingFrames();
      }
    };
  }
}

function loadRemainingFrames() {
  for (let i = PRELOAD_COUNT; i < TOTAL_FRAMES; i++) {
    images[i].onload = () => renderFrame(frameState.currentFrame);
    images[i].src = FRAME_PATH(i + 1);
  }
}

// Smooth Interpolation para animação super fluida
function animate() {
  if (Math.abs(frameState.currentFrame - frameState.targetFrame) > 0.01) {
    frameState.currentFrame += (frameState.targetFrame - frameState.currentFrame) * 0.15;
    renderFrame(frameState.currentFrame);
  }
  requestAnimationFrame(animate);
}

// Mapeia o Scroll da página para o Frame da Animação
function handleScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  
  if (maxScroll <= 0) return;

  // Animação percorre os 120 frames durante toda a extensão da página (do topo até o final)
  const scrollFraction = Math.min(1, Math.max(0, scrollTop / maxScroll));
  frameState.targetFrame = Math.min(
    TOTAL_FRAMES - 1,
    scrollFraction * (TOTAL_FRAMES - 1)
  );
}

// Event Listeners
window.addEventListener('resize', resizeCanvas);
window.addEventListener('scroll', handleScroll, { passive: true });

// Inicialização
initFrames();
resizeCanvas();
handleScroll();
requestAnimationFrame(animate);
