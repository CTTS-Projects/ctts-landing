import Approach from "./components/Approach";
import Audiences from "./components/Audiences";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Reach from "./components/Reach";
import Roadmap from "./components/Roadmap";
import Solutions from "./components/Solutions";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Solutions />
        <Approach />
        <Audiences />
        <Reach />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
