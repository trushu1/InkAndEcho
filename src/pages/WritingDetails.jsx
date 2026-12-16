
import { useParams, Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { toBlob } from 'html-to-image';
import writings from '../writings';

function WritingDetails() {
  const { id } = useParams();
  const writing = writings.find((item) => item.id === id);

  const imageRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!writing) {
    return (
      <div className="reading-page">
        <h2>Words not found...</h2>
        <Link to="/writings">Return to writings</Link>
      </div>
    );
  }

  const copyWriting = async () => {
    try {
      await navigator.clipboard.writeText(
        `${writing.title}\n\n${writing.content}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Unable to copy. Please try again.');
    }
  };

  
const downloadImage = async () => {
  const element = imageRef.current;

  if (!element || downloading) return;

  try {
    setDownloading(true);

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const rect = element.getBoundingClientRect();

    const width = Math.ceil(rect.width);
    const height = Math.ceil(element.scrollHeight);

    if (!width || !height) {
      throw new Error('Invalid image dimensions.');
    }

    const blob = await toBlob(element, {
      cacheBust: true,
      pixelRatio: 2,
      width,
      height,
      canvasWidth: width * 2,
      canvasHeight: height * 2,
      backgroundColor: '#faf7f1',
      style: {
        width: `${width}px`,
        height: `${height}px`,
        minWidth: `${width}px`,
        maxWidth: 'none',
        maxHeight: 'none',
        margin: '0',
        transform: 'none',
        overflow: 'visible',
        boxShadow: 'none',
      },
    });

    if (!blob || blob.size === 0) {
      throw new Error('PNG generation failed.');
    }

    const imageUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.download = `${writing.id}.png`;
    link.href = imageUrl;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(imageUrl), 3000);

  } catch (error) {
    console.error('Image download failed:', error);
    alert('Unable to download the image. Please try again.');
  } finally {
    setDownloading(false);
  }
};


  return (
    <main className="reading-page">
      <Link to="/writings" className="back-link">
        ← Back to all writings
      </Link>

      <article className="reading-content" ref={imageRef}>
        <p className="eyebrow">
          {writing.category.toUpperCase()} · A PIECE OF INK & ECHO
        </p>

        <h1>{writing.title}</h1>

        <div className="reading-divider">❧</div>

        <div className="writing-text">
          {writing.content.split('\n').map((line, index) => (
            <p key={index}>{line || '\u00A0'}</p>
          ))}
        </div>

        <p className="reading-ending">
          Some words are written. Some are felt. ♡
        </p>
      </article>

      <div className="writing-actions">
        <button onClick={copyWriting}>
          {copied ? '✓ Copied!' : 'Copy Text'}
        </button>

        <button onClick={downloadImage} disabled={downloading}>
          {downloading ? 'Preparing Image...' : '↓ Download as Image'}
        </button>
      </div>
    </main>
  );
}

export default WritingDetails;
