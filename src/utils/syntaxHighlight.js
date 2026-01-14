import { getThemeColors } from './themes';

const PATTERNS = {
  comment: /\/\/.*|\/\*[\s\S]*?\*\/|#.*/g,
  string: /(["'`])(?:(?=(\\?))\2.)*?\1/g,
  keyword: /\b(function|const|let|var|if|else|return|for|while|class|import|export|from|async|await|def|print|public|private|static|void|int|string|bool)\b/g,
  number: /\b\d+\.?\d*\b/g,
  function: /\b([a-zA-Z_]\w*)\s*(?=\()/g,
};

export function highlightCode(code, language, theme) {
  const colors = getThemeColors(theme);
  
  // Simple approach: just return plain text with base color
  // Satori has limitations with complex HTML
  return code;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
