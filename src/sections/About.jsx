import { useEffect } from "react";
import hello from "../../hello.json";
import Lottie from "lottie-react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section id="about" className="pt-20 pb-12 px-4 sm:px-8">
      <div
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="900"
        className="flex flex-col items-center justify-center max-w-5xl mx-auto"
      >
        <h1 className="p-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 text-5xl sm:text-6xl font-bold text-center mb-6">
          About Me
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full">
          <div className="w-full md:w-4/12 flex justify-center">
            <div className="max-w-[220px] w-full">
              <Lottie animationData={hello} />
            </div>
          </div>

          <div className="w-full md:w-8/12 space-y-3 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              I&apos;m a Computer Science undergraduate at{" "}
              <span className="text-white font-semibold">IIIT Kota</span>,
              passionate about building scalable applications and solving
              real-world problems. I enjoy working with{" "}
              <span className="text-white font-medium">
                Full Stack Development, Backend Systems, and emerging AI
                technologies
              </span>
              , while constantly learning and building things that matter.
            </p>
            <p>
              Currently maintaining an{" "}
              <span className="text-white font-semibold">8.89 / 10 GPA</span>{" "}
              in B.Tech CSE, I focus on writing clean, reliable systems and
              continuously sharpening my algorithmic thinking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
