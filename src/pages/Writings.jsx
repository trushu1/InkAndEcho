
import { Link } from 'react-router-dom';
import writings from '../writings';

function Writings() {
  return (
    <main className="writings-page">
      <div className="writings-header">
        <p className="eyebrow">A COLLECTION OF THOUGHTS & FEELINGS</p>
        <h1>Every word has a <em>story.</em></h1>
        <p>
          A little collection of poems, reflections and stories
          written with a little ink and a lot of heart.
        </p>
      </div>

      <div className="all-writings-grid">
        {writings.map((writing) => (
          <article className="writing-card" key={writing.id}>
            <span className="writing-category">
              {writing.category.toUpperCase()}
            </span>

            <h2>{writing.title}</h2>

            <p>{writing.excerpt}</p>

            <Link to={`/writings/${writing.id}`}>
              Read the piece →
            </Link>
          </article>
        ))}
      </div>

      <div className="writings-back-home">
        <Link to="/">← Return to home</Link>
      </div>
    </main>
  );
}

export default Writings;
