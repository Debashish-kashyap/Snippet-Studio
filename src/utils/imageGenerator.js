import { getThemeColors } from './themes';

export async function generateImage(code, language, theme) {
  const colors = getThemeColors(theme);
  
  // Create a temporary canvas to measure text
  const tempCanvas = document.createElement('canvas');
  const tempCtx = tempCanvas.getContext('2d');
  tempCtx.font = '16px monospace';
  
  // Calculate the width needed based on longest line
  const lines = code.split('\n');
  let maxLineWidth = 0;
  
  lines.forEach(line => {
    const width = tempCtx.measureText(line).width;
    if (width > maxLineWidth) {
      maxLineWidth = width;
    }
  });
  
  // Add padding for the card (left + right padding + some extra space)
  const horizontalPadding = 80;
  const minWidth = 600;
  const maxWidth = 1200;
  const calculatedWidth = Math.min(maxWidth, Math.max(minWidth, maxLineWidth + horizontalPadding));
  
  // Calculate height based on number of lines
  const lineHeight = 24;
  const headerHeight = 100; // Increased for new header design
  const footerHeight = 50;
  const minHeight = 300;
  const maxHeight = 800;
  const calculatedHeight = Math.min(maxHeight, Math.max(minHeight, lines.length * lineHeight + headerHeight + footerHeight));
  
  // Create the actual canvas
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = calculatedWidth;
  canvas.height = calculatedHeight;
  
  // Draw card background
  ctx.fillStyle = colors.cardBg;
  roundRect(ctx, 0, 0, canvas.width, canvas.height, 16);
  ctx.fill();
  
  // Draw header background bar
  ctx.fillStyle = colors.headerBg;
  ctx.fillRect(0, 0, canvas.width, 70);
  // Round top corners
  ctx.clearRect(0, 0, canvas.width, 16);
  ctx.fillStyle = colors.headerBg;
  roundRect(ctx, 0, 0, canvas.width, 70, 16);
  ctx.fill();
  ctx.fillRect(0, 54, canvas.width, 16); // Fill bottom to make it square
  
  // Draw window dots
  const dotY = 30;
  const dotSize = 16;
  const dotGap = 10;
  
  ctx.fillStyle = '#ff5f56';
  ctx.beginPath();
  ctx.arc(30, dotY, dotSize / 2, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#ffbd2e';
  ctx.beginPath();
  ctx.arc(30 + dotSize + dotGap, dotY, dotSize / 2, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#27c93f';
  ctx.beginPath();
  ctx.arc(30 + (dotSize + dotGap) * 2, dotY, dotSize / 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw language icon and filename
  const filename = getFilename(language);
  const iconX = canvas.width / 2 - 100;
  const iconY = dotY;
  
  // Draw language logo
  drawLanguageLogo(ctx, language, iconX, iconY - 12, 24);
  
  // Draw filename
  ctx.fillStyle = colors.text;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(filename, iconX + 40, dotY + 7);
  
  // Draw code with syntax highlighting
  ctx.font = '16px monospace';
  ctx.textAlign = 'left';
  
  const codeStartY = 110;
  
  lines.forEach((line, index) => {
    const y = codeStartY + index * lineHeight;
    drawHighlightedLine(ctx, line, 40, y, colors);
  });
  
  // Draw footer
  ctx.fillStyle = colors.text;
  ctx.globalAlpha = 0.5;
  ctx.font = '14px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('Snippet Studio', canvas.width - 30, canvas.height - 20);
  ctx.globalAlpha = 1;
  
  // Convert canvas to blob URL
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      resolve(url);
    }, 'image/png');
  });
}

function getFilename(language) {
  const filenames = {
    javascript: 'main.js',
    python: 'main.py',
    java: 'Main.java',
    c: 'main.c',
    cpp: 'main.cpp',
    rust: 'main.rs',
    go: 'main.go',
  };
  return filenames[language] || 'code.txt';
}

function getLanguageIcon(language) {
  const icons = {
    javascript: '🟨',
    python: '🐍',
    java: '☕',
    cpp: '⚙️',
    rust: '🦀',
    go: '🔵',
  };
  return icons[language] || '📄';
}

function drawLanguageLogo(ctx, language, x, y, size) {
  ctx.save();
  
  switch (language) {
    case 'javascript':
      // JavaScript logo - yellow square with JS
      ctx.fillStyle = '#f7df1e';
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = '#000000';
      ctx.font = `bold ${size * 0.6}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('JS', x + size / 2, y + size / 2 + 1);
      break;
      
    case 'python':
      // Python logo - blue and yellow with Py text
      ctx.fillStyle = '#3776ab';
      ctx.fillRect(x, y, size / 2, size);
      ctx.fillStyle = '#ffd343';
      ctx.fillRect(x + size / 2, y, size / 2, size);
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${size * 0.5}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Py', x + size / 2, y + size / 2 + 1);
      break;
      
    case 'c':
      // C logo - blue square with C
      ctx.fillStyle = '#a8b9cc';
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = '#283593';
      ctx.font = `bold ${size * 0.7}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C', x + size / 2, y + size / 2 + 1);
      break;
      
    case 'java':
      // Java logo - red coffee cup
      ctx.fillStyle = '#f89820';
      roundRect(ctx, x, y + size * 0.3, size * 0.7, size * 0.6, 2);
      ctx.fill();
      ctx.strokeStyle = '#f89820';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + size * 0.8, y + size * 0.5, size * 0.15, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      break;
      
    case 'cpp':
      // C++ logo - blue hexagon with C++
      ctx.fillStyle = '#00599c';
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${size * 0.45}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C++', x + size / 2, y + size / 2 + 1);
      break;
      
    case 'rust':
      // Rust logo - orange gear
      ctx.fillStyle = '#ce422b';
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size * 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
      
    case 'go':
      // Go logo - cyan with text
      ctx.fillStyle = '#00add8';
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${size * 0.6}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Go', x + size / 2, y + size / 2 + 1);
      break;
      
    default:
      // Default - gray document icon
      ctx.fillStyle = '#6e7781';
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = '#ffffff';
      ctx.font = `${size * 0.5}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('{ }', x + size / 2, y + size / 2 + 1);
  }
  
  ctx.restore();
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function extractFirstColor(gradient) {
  const match = gradient.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/);
  return match ? match[0] : '#282a36';
}

function extractSecondColor(gradient) {
  const matches = gradient.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/g);
  return matches && matches.length > 1 ? matches[1] : '#44475a';
}

function drawHighlightedLine(ctx, line, x, y, colors) {
  const tokens = tokenizeLine(line);
  let currentX = x;
  
  tokens.forEach(token => {
    ctx.fillStyle = getTokenColor(token.type, colors);
    ctx.fillText(token.value, currentX, y);
    currentX += ctx.measureText(token.value).width;
  });
}

function tokenizeLine(line) {
  const tokens = [];
  let remaining = line;
  let position = 0;
  
  const patterns = [
    { type: 'comment', regex: /^(\/\/.*|\/\*[\s\S]*?\*\/|#.*)/ },
    { type: 'string', regex: /^(["'`](?:[^"'`\\]|\\.)*["'`])/ },
    { type: 'keyword', regex: /^(function|const|let|var|if|else|return|for|while|class|import|export|from|async|await|def|print|public|private|static|void|int|string|bool|new|this|super|extends|implements|interface|enum|type|namespace|package|try|catch|finally|throw|switch|case|break|continue|do|in|of|as|with|yield|delete|typeof|instanceof)\b/ },
    { type: 'number', regex: /^(\d+\.?\d*)/ },
    { type: 'function', regex: /^([a-zA-Z_]\w*)(?=\s*\()/ },
    { type: 'operator', regex: /^([+\-*/%=<>!&|^~?:]+|&&|\|\||===|!==|==|!=|<=|>=|=>|\.\.\.|\?\.)/ },
    { type: 'punctuation', regex: /^([{}()\[\];,\.])/ },
    { type: 'whitespace', regex: /^(\s+)/ },
  ];
  
  while (remaining.length > 0) {
    let matched = false;
    
    for (const pattern of patterns) {
      const match = remaining.match(pattern.regex);
      if (match) {
        tokens.push({ type: pattern.type, value: match[1] });
        remaining = remaining.slice(match[1].length);
        matched = true;
        break;
      }
    }
    
    if (!matched) {
      // Default: treat as identifier or text
      const match = remaining.match(/^([a-zA-Z_]\w*|\S)/);
      if (match) {
        tokens.push({ type: 'identifier', value: match[1] });
        remaining = remaining.slice(match[1].length);
      } else {
        tokens.push({ type: 'text', value: remaining[0] });
        remaining = remaining.slice(1);
      }
    }
  }
  
  return tokens;
}

function getTokenColor(type, colors) {
  switch (type) {
    case 'keyword':
      return colors.keyword;
    case 'string':
      return colors.string;
    case 'function':
      return colors.function;
    case 'comment':
      return colors.comment;
    case 'number':
      return colors.number;
    case 'operator':
    case 'punctuation':
      return colors.text;
    case 'whitespace':
      return 'transparent';
    case 'identifier':
    default:
      return colors.text;
  }
}
