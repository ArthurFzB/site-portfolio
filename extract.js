const { execFile } = require('child_process');
const fs = require('fs');
const path = require('path');
const ffmpegPath = require('ffmpeg-static');

async function extract() {
  const framesDir = path.join(__dirname, 'public', 'frames');
  if (fs.existsSync(framesDir)) {
    // Limpa frames antigos
    const oldFiles = fs.readdirSync(framesDir);
    for (const f of oldFiles) {
      if (f.endsWith('.webp')) {
        fs.unlinkSync(path.join(framesDir, f));
      }
    }
  } else {
    fs.mkdirSync(framesDir, { recursive: true });
  }

  const inputFile = path.join(__dirname, 'Sem Audio Meu Rosto.mp4');
  const outputFile = path.join(framesDir, 'frame%03d.webp');

  console.log('Extracting WebP frames from video...');
  console.log('Input video:', inputFile);
  console.log('Output format:', outputFile);

  // Parâmetros do FFmpeg para WebP otimizado:
  // -vf "scale=1080:-2,fps=12" -> reduz resolução mantendo proporção e gera 12 frames por segundo para animação leve
  // -c:v libwebp -quality 65 -> compressão WebP com excelente qualidade e tamanho reduzido (~30-80KB por frame)
  const args = [
    '-i', inputFile,
    '-vf', 'scale=1080:-2,fps=12',
    '-c:v', 'libwebp',
    '-quality', '65',
    '-compression_level', '4',
    '-y',
    outputFile
  ];

  execFile(ffmpegPath, args, (error, stdout, stderr) => {
    if (error) {
      console.error('Error during frame extraction:', error);
      console.error(stderr);
      process.exit(1);
    }
    
    const files = fs.readdirSync(framesDir).filter(f => f.endsWith('.webp')).sort();
    console.log(`Extraction complete! Successfully generated ${files.length} frames in public/frames/`);
    if (files.length > 0) {
      const sampleStats = fs.statSync(path.join(framesDir, files[0]));
      console.log(`First frame size (${files[0]}): ${(sampleStats.size / 1024).toFixed(1)} KB`);
    }
  });
}

extract();
