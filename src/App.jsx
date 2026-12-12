import { useEffect, useState } from 'react'
import './App.css'
import Hero from './components/Hero'

function App() {
    const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  return (
    <>
      <Hero />

      <section className="characters-section" id="characters">
        <h2>THE CHARACTERS</h2>
        <p>Meet the heroes of Hawkins.</p>

        <div className="character-grid">
          <div className="character-card">
            <img src="/images/eleven.jpg" alt="Eleven" />
            <h3>Eleven</h3>
            <p>The girl with extraordinary powers.</p>
          </div>

          <div className="character-card">
            <img src="/images/mike.jfif" alt="Mike Wheeler" />
            <h3>Mike Wheeler</h3>
            <p>A loyal friend who never gives up.</p>
          </div>

          <div className="character-card">
            <img src="/images/v1.png" alt="The Upside Down" />
            <h3>The Upside Down</h3>
            <p>A mysterious dimension hiding dark secrets.</p>
          </div>

          <div className="character-card">
            <img src="/images/will1.webp" alt="Will Byers" />
            <h3>Will Byers</h3>
            <p>The boy connected to the Upside Down.</p>
          </div>
        </div>       
      </section>

      <section className="episodes-section" id="episodes">
        <h2>THE EPISODES</h2>
        <p>Every mystery begins with a story.</p>

        <div className="episode-card">
          <h3>Chapter One: The Vanishing of Will Byers</h3>
          <p>November 1983. A young boy mysteriously disappears in Hawkins.</p>
        </div>

        <div className="episode-card">
          <h3>Chapter Two: The Weirdo on Maple Street</h3>
          <p>A strange girl appears, and nothing in Hawkins feels normal anymore.</p>
        </div>

        <div className="episode-card">
          <h3>Chapter Three: Holly, Jolly</h3>
          <p>Strange messages reveal that Will may still be alive.</p>
        </div>
      </section>

      <section className="upside-section" id="upside-down">
        <h2>WELCOME TO THE UPSIDE DOWN</h2>
        <p>
          Beneath the familiar streets of Hawkins lies a dark world
          filled with terrifying secrets.
        </p>
      </section>

      <section className="season-section" id="season">
        <h2>THE FINAL SEASON</h2>
        <p>
          The final chapter brings the story of Hawkins to its
          ultimate battle. The fate of the world hangs in the balance.
        </p>
        <div className="season-banner">
          <h3>ONE LAST ADVENTURE</h3>
          <p>Every ending has a beginning.</p>
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>ABOUT THE SERIES</h2>
        <p>
          Stranger Things is a supernatural mystery set in the
          quiet town of Hawkins, where secret experiments,
          mysterious disappearances and terrifying creatures
          reveal a world beyond our imagination.
        </p>
        <p className="about-highlight">
          FRIENDSHIP. COURAGE. MYSTERY. THE UNKNOWN.
        </p>
      </section>

      <footer className="site-footer">
        <h2>STRANGER THINGS</h2>

        <p>Enter the mystery. Explore Hawkins. Discover the Upside Down.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#characters">Characters</a>
          <a href="#episodes">Episodes</a>
          <a href="#season">Season 5</a>
          <a href="#about">About</a>
        </div>

        <p className="copyright">
          Unoffical Stranger Things Rohith Reddy Fan-Made Website. All rights reserved.
        </p>
      </footer>

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}

    </>
  )
}

export default App