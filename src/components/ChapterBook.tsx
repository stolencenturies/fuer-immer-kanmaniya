
import { useState } from "react";
import {
  BookOpen,
  Feather,
  Star,
  Heart,
  Snowflake,
  ChevronDown,
} from "lucide-react";
import "./ChapterBook.css";

const chapters = [
  {
    number: "I",
    date: "26 AUGUST 2026",
    title: "The Beginning",
    subtitle: "Wo unsere Geschichte begann",
    description:
      "Every beautiful story has a first page. This is ours.",
    icon: BookOpen,
    letterTitle: "The first page",
    letter:
      "I sometimes think about how one little beginning can become such a meaningful part of life. This chapter is about the beginning of our story, the first conversations, and all the possibilities that came with them.",
    quote: "Every story begins somewhere. Ours began here.",
  },
  {
    number: "II",
    date: "26 SEPTEMBER 2026",
    title: "The Little Things",
    subtitle: "Die kleinen Dinge",
    description:
      "The tiny moments that quietly became precious memories.",
    icon: Feather,
    letterTitle: "Little things, big meaning",
    letter:
      "This chapter belongs to the little things: the conversations, the silly moments, the unexpected smiles, and the details that make ordinary days worth remembering. Sometimes the smallest moments become the stories we keep.",
    quote: "It was never just the big moments.",
  },
  {
    number: "III",
    date: "26 OCTOBER 2026",
    title: "A Favourite Chapter",
    subtitle: "Mein Lieblingskapitel",
    description:
      "A collection of reasons, appreciation, and lovely discoveries.",
    icon: Star,
    letterTitle: "Things I appreciate",
    letter:
      "There are so many things worth appreciating: kindness, curiosity, humour, little habits, thoughtful words, and the way someone can make a conversation memorable. This chapter is a reminder to celebrate those details.",
    quote: "Some people make ordinary pages feel special.",
  },
  {
    number: "IV",
    date: "26 NOVEMBER 2026",
    title: "All That We've Shared",
    subtitle: "Alles, was wir teilen",
    description:
      "The memories, lessons, laughter, and moments along the way.",
    icon: Heart,
    letterTitle: "A chapter of memories",
    letter:
      "A story is made of more than dates. It is made of conversations, shared experiences, things we learn, moments we laugh about, and the memories that become part of our own little collection.",
    quote: "The memories are part of the story.",
  },
  {
    number: "V",
    date: "26 DECEMBER 2026",
    title: "Für immer",
    subtitle: "Ein neues Kapitel",
    description:
      "Five months behind us, and a new chapter waiting to be written.",
    icon: Snowflake,
    letterTitle: "The Christmas chapter",
    letter:
      "Here we are, at the fifth chapter. Five months of a story that has given us so many moments to look back on. I hope the pages ahead bring new places, new experiences, more laughter, and countless memories to celebrate.",
    quote: "The best part of a book is that another page can begin.",
  },
];

function ChapterBook() {
  const [openChapter, setOpenChapter] = useState<string | null>(null);

  function toggleChapter(number: string) {
    setOpenChapter((current) => (current === number ? null : number));
  }

  return (
    <section className="chapter-book" id="five-chapters">
      <div className="chapter-book-heading">
        <span className="chapter-book-overline">
          THE STORY OF US · VOLUME V
        </span>

        <h2>Five Chapters,</h2>
        <h3>One Little Story.</h3>

        <p>
          Five months, five chapters, and a collection of
          memories worth keeping.
        </p>

        <div className="chapter-book-divider">
          <span />
          <Star size={16} />
          <span />
        </div>
      </div>

      <div className="chapter-timeline">
        {chapters.map((chapter) => {
          const ChapterIcon = chapter.icon;
          const isOpen = openChapter === chapter.number;

          return (
            <article
              className={`chapter-card ${isOpen ? "chapter-card-open" : ""}`}
              key={chapter.number}
            >
              <div className="chapter-marker">
                <span>{chapter.number}</span>
              </div>

              <div className="chapter-card-content">
                <div className="chapter-card-top">
                  <span className="chapter-date">{chapter.date}</span>
                  <ChapterIcon size={20} className="chapter-icon" />
                </div>

                <h4>{chapter.title}</h4>
                <p className="chapter-subtitle">{chapter.subtitle}</p>
                <p className="chapter-description">
                  {chapter.description}
                </p>

                <button
                  className="chapter-read-button"
                  onClick={() => toggleChapter(chapter.number)}
                  aria-expanded={isOpen}
                  aria-controls={`chapter-letter-${chapter.number}`}
                >
                  {isOpen ? "Close chapter" : "Read this chapter"}
                  <ChevronDown
                    size={16}
                    className={isOpen ? "chapter-chevron-open" : ""}
                  />
                </button>

                {isOpen && (
                  <div
                    className="chapter-letter"
                    id={`chapter-letter-${chapter.number}`}
                  >
                    <span className="chapter-letter-label">
                      A LETTER FROM THE HEART
                    </span>

                    <h5>{chapter.letterTitle}</h5>

                    <p>{chapter.letter}</p>

                    <blockquote>
                      “{chapter.quote}”
                    </blockquote>

                    <span className="chapter-letter-end">
                      With love, ♡
                    </span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="chapter-book-footer">
        <span>ENDE DES KAPITELS</span>
        <Heart size={15} />
        <span>TO BE CONTINUED...</span>
      </div>
    </section>
  );
}

export default ChapterBook;