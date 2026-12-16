
import '../App.css';

function Home() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <header className="navbar">
        <h2 className="logo">Ink & Echo<span>.</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#writings">Writings</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <a href="/writings" className="nav-button">
          Explore Writings
        </a>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            A LITTLE SPACE FOR WORDS & FEELINGS
          </p>

          <h1>
            Where words
            <br />
            find their <em>echo.</em>
          </h1>

          <p className="hero-description">
            Some feelings are too beautiful to be spoken.
            So, I write them down.
          </p>

          <a href="#writings" className="hero-button">
            Discover My Writings →
          </a>

          <p className="hero-note">
            Write ✦ Reflect ✦ Repeat
          </p>
        </div>

        <div className="hero-image">
          <div className="image-caption">
            <span>little thoughts,</span>
            <span>lasting echoes.</span>
          </div>
        </div>
      </section>

      {/* Featured Writings Section */}
      <section className="featured" id="writings">

        <div className="section-heading">
          <p className="eyebrow">WORDS FROM THE HEART</p>
          <h2>A Few Things I've <em>Written</em></h2>
          <p>Little pieces of my world, collected in words.</p>
        </div>

        <div className="writing-grid">

          <article className="writing-card">
            <span className="writing-category">POETRY · 01</span>
            <h3>The Unsaid Words</h3>
            <p>
              Some feelings are never spoken,
              yet they find a way to stay forever.
            </p>
            <a href="/writings/the-unsaid-words">
              Read the piece →
            </a>
          </article>

          <article className="writing-card featured-card">
            <span className="writing-category">REFLECTIONS · 02</span>
            <h3>A Quiet Kind of Love</h3>
            <p>
              Not everything beautiful makes noise.
              Some things bloom quietly within us.
            </p>
            <a href="/writings/a-quiet-kind-of-love">
              Read the piece →
            </a>
          </article>

          <article className="writing-card">
            <span className="writing-category">SHORT STORIES · 03</span>
            <h3>Letters to Myself</h3>
            <p>
              A little conversation with the person
              I am still learning to become.
            </p>
            <a href="/writings/letters-to-myself">
              Read the piece →
            </a>
          </article>

        </div>
      </section>

      {/* Categories Section */}
      <section className="categories" id="categories">

        <div className="section-heading">
          <p className="eyebrow">EXPLORE THE COLLECTION</p>
          <h2>Words for Every <em>Mood</em></h2>
          <p>Every feeling deserves its own little space.</p>
        </div>

        <div className="category-grid">

          <div className="category-card">
            <span>✒</span>
            <h3>Poetry</h3>
            <p>For feelings that rhyme with the heart.</p>
          </div>

          <div className="category-card">
            <span>❧</span>
            <h3>Short Stories</h3>
            <p>Little worlds waiting to be discovered.</p>
          </div>

          <div className="category-card">
            <span>☁</span>
            <h3>Reflections</h3>
            <p>Thoughts that make us pause and wonder.</p>
          </div>

          <div className="category-card">
            <span>♡</span>
            <h3>Letters</h3>
            <p>Words written to people, places and moments.</p>
          </div>

        </div>
      </section>

      {/* About the Writer */}
      <section className="about" id="about">

        <div className="about-decoration">
          <span>❧</span>
          <small>a little corner of my world</small>
        </div>

        <div className="about-content">

          <p className="eyebrow">
            A NOTE FROM THE WRITER · NO. 001
          </p>

          <h2>
            The soul behind
            <br />
            the <em>sentences.</em>
          </h2>

          <p className="about-greeting">
            Dear wandering soul,
          </p>

          <p>
            Hello, stranger. I'm the little voice behind Ink & Echo —
            someone who finds poetry in passing thoughts, beauty in
            ordinary days, and sometimes, an entire universe in a
            feeling that lasts only a second.
          </p>

          <p>
            I've always felt that some emotions are too delicate
            for conversations, some memories too beautiful to fade,
            and some thoughts too loud to remain unspoken.
            So, I let them find their way here — through poems,
            little stories, reflections and letters that may or
            may not have been written to someone.
          </p>

          <p>
            This space is my collection of almost-forgotten moments,
            unfinished thoughts, midnight feelings, and words that
            finally found a home.
          </p>

          <div className="about-quote">
            "Some feelings deserve more than a passing thought."
          </div>

          <div className="pressed-flower">
            <span>✿</span>
            <small>Collected from moments, not gardens.</small>
          </div>

          <p className="about-closing">
            And if you find a piece of yourself in these words...
            <br />
            perhaps we were never strangers after all.
          </p>

          <p className="about-signature">
            With ink-stained thoughts & an ever-curious heart,
            <br />
            <span>— The girl behind the ink ♡</span>
          </p>

          {/* Secret Letter */}
          <div className="secret-letter">
            <details>
              <summary>
                <span className="envelope-icon">✉</span>
                One little secret before you go...
              </summary>

              <div className="secret-message">
                <p>Dear reader,</p>

                <p>
                  Psst... there's a little piece of my heart
                  hidden in every page. Thank you for finding
                  your way here.
                </p>

                <p>With love, always. ♡</p>
              </div>
            </details>
          </div>

          {/* Final Surprise */}
          <div className="about-surprise">
            <details>
              <summary>
                One last thing before you go...
              </summary>

              <p className="surprise-reveal">
                You may leave this page, but I hope a little
                sentence follows you.
              </p>
            </details>
          </div>

          <p className="about-footnote">
            P.S. If a sentence stays with you, it was meant to find you.
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>Ink & Echo<span>.</span></h2>

        <p>Some feelings deserve to live forever in words.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#writings">Writings</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-line"></div>

        <p className="copyright">
          © 2026 Ink & Echo. Made with love and a little ink.
        </p>

        <p className="footer-motto">
          Write ✦ Reflect ✦ Repeat
        </p>
      </footer>

    </div>
  );
}

export default Home;
