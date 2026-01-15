import { useState } from 'react';
import CodeEditor from './components/CodeEditor';
import ImagePreview from './components/ImagePreview';
import ThemeSelector from './components/ThemeSelector';
import { generateImage } from './utils/imageGenerator';
import './App.css';

const SAMPLE_CODE = `const enter = name => \`👀 Alert: Developer \${name} has entered Snippet Studio. Let's build something awesome!\`;

console.log(enter("User"));
console.log("🛠️ Developed by Debashish");`;

function App() {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState('javascript');
  const [theme, setTheme] = useState('dracula');
  const [imageUrl, setImageUrl] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const url = await generateImage(code, language, theme);
      setImageUrl(url);
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Snippet Studio</h1>
        <p>Turn your code into beautiful social media images</p>
      </header>

      <div className="container">
        <div className="editor-section">
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
          />
          <ThemeSelector theme={theme} setTheme={setTheme} />
          <button 
            className="generate-btn" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating...' : '🎨 Generate Image'}
          </button>
        </div>

        <div className="preview-section">
          <ImagePreview imageUrl={imageUrl} isGenerating={isGenerating} />
        </div>
      </div>
    </div>
  );
}

export default App;
