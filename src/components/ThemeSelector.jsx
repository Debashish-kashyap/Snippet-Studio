import './ThemeSelector.css';

const THEMES = [
  { value: 'dracula', label: '🧛 Dracula', bg: '#282a36' },
  { value: 'monokai', label: '🌙 Monokai', bg: '#272822' },
  { value: 'github-light', label: '☀️ GitHub Light', bg: '#ffffff' },
  { value: 'nord', label: '❄️ Nord', bg: '#2e3440' },
  { value: 'synthwave', label: '🌆 Synthwave', bg: '#2b213a' },
  { value: 'light-green', label: '🌿 Light Green', bg: '#d4f4dd' },
];

function ThemeSelector({ theme, setTheme }) {
  return (
    <div className="theme-selector">
      <label>Theme:</label>
      <div className="theme-grid">
        {THEMES.map((t) => (
          <button
            key={t.value}
            className={`theme-option ${theme === t.value ? 'active' : ''}`}
            onClick={() => setTheme(t.value)}
            style={{ '--theme-bg': t.bg }}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ThemeSelector;
