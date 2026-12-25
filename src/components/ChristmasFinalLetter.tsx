
import { useState } from "react";
import { Heart, Feather, Sparkles, MailOpen } from "lucide-react";
import "./ChristmasFinalLetter.css";

function ChristmasFinalLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="christmas-final" id="final-christmas-letter">
      <div className="christmas-final-decoration" aria-hidden="true">
        <Sparkles />
        <span>✦</span>
        <Heart />
      </div>

      <div className="christmas-final-heading">
        <span className="christmas-final-eyebrow">
          THE LAST PAGE OF VOLUME V
        </span>

        <h2>Before the story continues...</h2>

        <p>
          One final letter, written beneath the Christmas stars.
        </p>
      </div>

      <div className={`final-letter-envelope ${isOpen ? "is-open" : ""}`}>
        <div className="final-letter-paper">
          <div className="final-letter-paper-inner">
            <span className="final-letter-date">
              26 DECEMBER 2026
            </span>

            <h3>To my favourite chapter,</h3>

            <div className="final-letter-body">
              <p>
                Five months ago, a new chapter began. Since then,
                so many little moments have found their way into
                this collection.
              </p>

              <p>
                I wanted to make something that could hold a few
                of those moments: the conversations, the laughter,
                the lovely details, and the dreams we can still
                look forward to.
              </p>

              <p>
                I hope you remember that your thoughts, your
                creativity, your curiosity, and all the little
                things that make you yourself are worth celebrating.
              </p>

              <p>
                May this Christmas bring you peaceful days,
                beautiful discoveries, warm memories, and reasons
                to smile. And may the next chapters give us even
                more wonderful stories to tell.
              </p>

              <p>
                This is not the end of the book. It is simply
                the end of Volume V.
              </p>
            </div>

            <div className="final-letter-signature">
              <span>Mit ganz viel Liebe,</span>
              <strong>Your Slytherin ♡</strong>
            </div>

            <div className="final-letter-heart">
              <Heart size={22} fill="currentColor" />
            </div>
          </div>
        </div>

        <div className="final-envelope-body">
          <div className="final-envelope-flap" />
          <div className="final-envelope-seal">♡</div>
        </div>
      </div>

      <button
        className="final-letter-button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <>
            <MailOpen size={17} />
            Close the letter
          </>
        ) : (
          <>
            <Feather size={17} />
            Read the final letter
          </>
        )}
      </button>

      <div className="christmas-final-footer">
        <span>ENDE</span>
        <Heart size={14} />
        <span>ABER NICHT DAS ENDE UNSERER GESCHICHTE</span>
      </div>
    </section>
  );
}

export default ChristmasFinalLetter;
