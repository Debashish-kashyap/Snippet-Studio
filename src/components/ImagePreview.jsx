import './ImagePreview.css';

function ImagePreview({ imageUrl, isGenerating }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `code-snippet-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="image-preview">
      <h2>Preview</h2>
      {isGenerating && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Generating your beautiful image...</p>
        </div>
      )}
      {!isGenerating && !imageUrl && (
        <div className="placeholder">
          <p>👈 Configure your code and click Generate</p>
        </div>
      )}
      {!isGenerating && imageUrl && (
        <div className="preview-content">
          <img src={imageUrl} alt="Generated code snippet" />
          <button className="download-btn" onClick={handleDownload}>
            ⬇️ Download Image
          </button>
        </div>
      )}
    </div>
  );
}

export default ImagePreview;
