
import Navbar from "./components/Navbar";
import ChristmasCover from "./components/ChristmasCover";
import Hero from "./components/Hero";
import DayCounter from "./components/DayCounter";
import ChapterBook from "./components/ChapterBook";
import WinterDream from "./components/WinterDream";
import StarConstellation from "./components/StarConstellation";
import Timeline from "./components/Timeline";
import Reasons from "./components/Reasons";
import LoveLetters from "./components/LoveLetters";
import LoveMailbox from "./components/LoveMailbox";
import MemoryJournal from "./components/MemoryJournal";
import ForeverMilestone from "./components/ForeverMilestone";
import HiddenNotes from "./components/HiddenNotes";
import StarrySky from "./components/StarrySky";
import MusicPlayer from "./components/MusicPlayer";
import FinalLetter from "./components/FinalLetter";
import ChristmasFinalLetter from "./components/ChristmasFinalLetter";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <ChristmasCover />

        <div id="christmas-story">
          <Hero />
          <DayCounter />
          <ChapterBook />
          <WinterDream />
          <StarConstellation />
          <Timeline />
          <Reasons />
          <LoveLetters />
          <LoveMailbox />
          <MemoryJournal />
          <ForeverMilestone />
          <HiddenNotes />
          <StarrySky />
          <MusicPlayer />
          <FinalLetter />
          <ChristmasFinalLetter />
        </div>
      </main>

      <footer className="footer">
        Made with love, for our little forever ♡
      </footer>
    </>
  );
}

export default App;
