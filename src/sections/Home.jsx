import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  document.body.style.overflow = "auto";
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center bg-cover bg-center pt-16"
      style={{ backgroundImage: "url(/pexels-skylar-kang-6044198.jpg)" }}
    >
      <Navbar />
      <Hero />
    </section>
  );
};

export default Home;
