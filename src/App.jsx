import StarBackground from "./components/StarBackground";
import Intro from "./components/Intro";
import Timeline from "./components/Timeline";
import LoveLetter from "./components/LoveLetter";
import BirthdayCake from "./components/BirthdayCake";
import Ending from "./components/Ending";

function App() {
  return (
    <>
      {/* Animated Background */}
      <StarBackground />

      {/* Intro */}
      <section id="intro">
        <Intro />
      </section>

      {/* Timeline */}
      <section id="timeline" className="section">
        <Timeline />
      </section>

      {/* Love Letter */}
      <section id="letter" className="section">
        <LoveLetter />
      </section>

      {/* Birthday Cake */}
      <section id="cake" className="section">
        <BirthdayCake />
      </section>

      {/* Ending */}
      <section id="ending" className="section">
        <Ending />
      </section>
    </>
  );
}

export default App;