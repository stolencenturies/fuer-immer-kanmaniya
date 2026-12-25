import { useState } from "react";
import { ChevronDown, Sparkles, Star } from "lucide-react";
import "./ChristmasCover.css";

function ChristmasCover() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <section className="christmas-cover">
      <div className="christmas-cover-snow" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 8) * -1.7}s`,
              animationDuration: `${9 + (index % 6)}s`,
            }}
          />
        ))}
      </div>

      <div className="christmas-cover-content">
        <div className="christmas-cover-label">
          <Star size={12} />
          <span>A CHRISTMAS EDITION · 2026</span>
          <Star size={12} />
        </div>

        <p className="christmas-cover-eyebrow">
          Für meine liebste Ravenclaw
        </p>

        <h1>
          The Christmas
          <span>Letters</span>
        </h1>

        <p className="christmas-cover-subtitle">
          Ein Weihnachtsmärchen für meine Ravenclaw
        </p>

        <div className="christmas-cover-divider">
          <span />
          <Sparkles size={15} />
          <span />
        </div>

        <div className={`christmas-envelope ${isOpened ? "opened" : ""}`}>
          <div className="envelope-paper">
            <span className="envelope-paper-label">
              VOLUME V
            </span>

            <p>
              Fünf Monate.
              <br />
              Unzählige Erinnerungen.
              <br />
              Eine kleine Ewigkeit.
            </p>

            <span className="envelope-paper-heart">♡</span>
          </div>

          <div className="envelope-body">
            <div className="envelope-flap" />

            <div className="envelope-seal">
              <span>♡</span>
            </div>
          </div>
        </div>

        <p className="christmas-cover-description">
          A little collection of memories, words and dreams,
          written for someone who makes ordinary days magical.
        </p>

        <button
          className="christmas-open-button"
          onClick={() => setIsOpened((previous) => !previous)}
          aria-expanded={isOpened}
        >
          {isOpened ? "Close the letter" : "Open your Christmas letter"}
          <Sparkles size={16} />
        </button>

        {isOpened && (
          <div className="christmas-reveal" role="status">
            <span className="christmas-reveal-german">
              Mein Lieblingsmensch ♡
            </span>

            <p>
              This little book holds five chapters of us.
              Take your time, turn each page, and find
              the memories waiting inside.
            </p>

            <a href="#christmas-story">
              Begin our little story
              <ChevronDown size={16} />
            </a>
          </div>
        )}

        <div className="christmas-cover-bottom">
          <span>26 · XII · 2026</span>
          <span>♡</span>
          <span>FOREVER IN EVERY SEASON</span>
        </div>
      </div>
    </section>
  );
}

export default ChristmasCover;