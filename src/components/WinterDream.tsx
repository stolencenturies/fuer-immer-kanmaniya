
import { useState } from "react";
import {
  Snowflake,
  Moon,
  Star,
  Heart,
  Trees,
  BookOpen,
} from "lucide-react";
import "./WinterDream.css";

const scenes = [
  {
    title: "A little Christmas market",
    german: "Der Weihnachtsmarkt",
    icon: Star,
    description:
      "Imagine a quiet Christmas market, warm golden lights, little wooden stalls, and the smell of cinnamon in the winter air.",
  },
  {
    title: "A walk through the snow",
    german: "Ein Spaziergang im Schnee",
    icon: Snowflake,
    description:
      "A peaceful winter evening, snow resting on rooftops, and a beautiful little town glowing under the night sky.",
  },
  {
    title: "A castle under the stars",
    german: "Das Schloss unter den Sternen",
    icon: Moon,
    description:
      "An old German castle standing beneath a sky full of stars, with windows glowing warmly against the winter night.",
  },
  {
    title: "A Christmas story",
    german: "Ein Weihnachtsmärchen",
    icon: BookOpen,
    description:
      "A quiet room, an old book, warm lights, and another chapter waiting to be written.",
  },
];

function WinterDream() {
  const [activeScene, setActiveScene] = useState<number | null>(null);

  return (
    <section className="winter-dream" id="winter-dream">
      <div className="winter-dream-stars" aria-hidden="true">
        {Array.from({ length: 35 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 43) % 90}%`,
              animationDelay: `${(index % 7) * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="winter-dream-content">
        <span className="winter-eyebrow">
          A DREAM WRITTEN IN WINTER
        </span>

        <h2>Ein Wintermärchen</h2>
        <p className="winter-subtitle">
          A little Christmas dream in Germany
        </p>

        <div className="winter-moon">
          <Moon size={43} strokeWidth={1} />
        </div>

        <div className="winter-village">
          <div className="village-mountain mountain-one" />
          <div className="village-mountain mountain-two" />

          <div className="village-castle">
            <div className="castle-tower tower-left" />
            <div className="castle-main">
              <span />
              <span />
              <span />
            </div>
            <div className="castle-tower tower-right" />
          </div>

          <div className="village-houses">
            {[0, 1, 2, 3].map((house) => (
              <div className={`village-house house-${house}`} key={house}>
                <div className="house-roof" />
                <div className="house-body">
                  <span />
                  <span />
                </div>
              </div>
            ))}
          </div>

          <div className="village-ground" />
          <Trees className="village-tree tree-left" />
          <Trees className="village-tree tree-right" />
        </div>

        <p className="winter-introduction">
          Somewhere in a little German town, where the rooftops
          wear snow like a blanket and every window glows with
          Christmas warmth, there is a story waiting to be told.
        </p>

        <div className="winter-scene-grid">
          {scenes.map((scene, index) => {
            const SceneIcon = scene.icon;
            const isActive = activeScene === index;

            return (
              <button
                className={`winter-scene-card ${isActive ? "active" : ""}`}
                key={scene.title}
                onClick={() =>
                  setActiveScene(isActive ? null : index)
                }
                aria-expanded={isActive}
              >
                <SceneIcon size={22} />
                <span className="scene-german">{scene.german}</span>
                <strong>{scene.title}</strong>

                {isActive && (
                  <span className="scene-description">
                    {scene.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="winter-ending">
          <Heart size={17} />
          <p>
            Manche Träume sind kleine Weihnachtsgeschichten.
          </p>
          <span>Some dreams become beautiful stories.</span>
        </div>
      </div>
    </section>
  );
}

export default WinterDream;
