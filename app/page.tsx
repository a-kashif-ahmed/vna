import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import EventNumbers from "./components/EventNumbers";
import WhySummit from "./components/WhySummit";
import PastSpeakers from "./components/PastSpeakers";
import DesignedFor from "./components/DesignedFor";
import FocusAreas from "./components/FocusAreas";
import OtherEvent from "./components/OtherEvent";
import Experience from "./components/Experience";
import WhyDubai from "./components/WhyDubai";
import PreviousParticipants from "./components/PreviousParticipants";
import LatestNews from "./components/LatestNews";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <EventNumbers />
      <WhySummit />
      <PastSpeakers />
      <DesignedFor />
      <FocusAreas />
      <OtherEvent />
      <Experience />
      <WhyDubai />
      <PreviousParticipants />
      <LatestNews />
      <Footer />
    </main>
  );
}