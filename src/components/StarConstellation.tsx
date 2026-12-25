
import { useState } from "react";
import { Star, Sparkles } from "lucide-react";
import "./StarConstellation.css";

const memories = [
  {
    month: "AUGUST",
    number: "01",
    title: "The First Star",
    description:
      "The first chapter of this little story. A beginning that deserves its own star.",
    message: "Every constellation needs a first light.",
  },
  {
    month: "SEPTEMBER",
    number: "02",
    title: "The Second Star",
    description:
      "A month of new conversations, little discoveries, and memories to keep.",
    message: "Some little moments stay with us.",
  },
  {
    month: "OCTOBER",
    number: "03",
    title: "The Third Star",
    description:
      "A reminder to appreciate the lovely details that make a story special.",
    message: "The smallest details can shine the brightest.",
  },
  {
    month: "NOVEMBER",
    number: "04",
    title: "The Fourth Star",
    description:
      "Another chapter added to the collection of moments we've shared.",
    message: "Every memory adds another light.",
  },
  {
    month: "DECEMBER",
    number: "05",
    title: "The Christmas Star",
    description:
      "Five months, five stars, and a new chapter beneath the winter sky.",
    message: "This little constellation is only beginning.",
  },
];

function StarConstellation() {
  const [selectedStar, setSelectedStar] = useState<number | null>(null);

  return (
    <section className="star-constellation" id="five-stars">
      <div className="constellation-content">
        <span className="constellation-eyebrow">
          OUR LITTLE UNIVERSE
        </span>

        <h2>Five Stars,</h2>
        <h3>Five Months.</h3>

        <p className="constellation-intro">
          Five little lights, each holding a chapter of this story.
          Choose a star to discover its meaning.
        </p>

        <div className="constellation-sky">
          <svg
            className="constellation-lines"
            viewBox="0 0 600 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 75 190 L 175 80 L 290 160 L 415 65 L 525 180"
              fill="none"
              stroke="rgba(197, 169, 119, 0.55)"
              strokeWidth="1.3"
              strokeDasharray="4 7"
            />
          </svg>

          {memories.map((memory, index) => {
            const positions = [
              { left: "12%", top: "60%" },
              { left: "29%", top: "22%" },
              { left: "48%", top: "49%" },
              { left: "69%", top: "19%" },
              { left: "87%", top: "57%" },
            ];

            return (
              <button
                key={memory.number}
                className={`constellation-star ${
                  selectedStar === index ? "selected" : ""
                }`}
                style={positions[index]}
                onClick={() =>
                  setSelectedStar(
                    selectedStar === index ? null : index
                  )
                }
                aria-label={`Open ${memory.month} star`}
                aria-pressed={selectedStar === index}
              >
                <Star size={27} fill="currentColor" />
                <span>{memory.number}</span>
              </button>
            );
          })}
        </div>

        {selectedStar !== null && (
          <div className="constellation-memory" role="status">
            <span>{memories[selectedStar].month} · STAR {memories[selectedStar].number}</span>

            <h4>{memories[selectedStar].title}</h4>

            <p>{memories[selectedStar].description}</p>

            <blockquote>
              “{memories[selectedStar].message}”
            </blockquote>
          </div>
        )}

        <div className="constellation-footer">
          <Sparkles size={18} />
          <p>Our story, written in stars.</p>
        </div>
      </div>
    </section>
  );
}

export default StarConstellation;
