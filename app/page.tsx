import Approach from "./components/Approach";
import Audiences from "./components/Audiences";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Reach from "./components/Reach";
import Solutions from "./components/Solutions";
import Ticker from "./components/Ticker";
import Work from "./components/Work";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Solutions />
        <Approach />
        <Work />
        <Audiences />
        <Reach />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
