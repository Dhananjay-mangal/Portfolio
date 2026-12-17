import { TypeAnimation } from "react-type-animation";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Hero = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="relative w-full flex justify-center items-center px-6 sm:px-10 py-6">
      <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-8 md:gap-16 w-full max-w-6xl mx-auto">
        {/* First column */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-duration="1200"
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl mb-2 sm:mb-3 font-bold leading-tight">
            Hey,
          </h1>
          <h1 className="text-4xl md:text-6xl mb-3 sm:mb-4 font-bold leading-tight">
            I&apos;m <span className="text-red-500">Dhananjay Mangal</span>
          </h1>
          <p className="mb-3 text-xl sm:text-3xl">
            <TypeAnimation
              sequence={[
                "I'm a <Full Stack Developer/>",
                1000,
                "I'm a <DSA Enthusiast/>",
                1000,
                "I'm a <Competitive Programmer/>",
                1000,
                "I'm a <MERN Stack Developer/>",
                1000,
              ]}
              wrapper="span"
              speed={50}
              style={{ display: "inline-block" }}
              repeat={Infinity}
            />
          </p>
          <p className="text-sm sm:text-base font-medium text-slate-200 mb-6">
            Full-Stack &amp; Backend Developer | 2⭐ @CodeChef (1510) | 500+ DSA Problems | Core Member @CodeBase | IIIT Kota CSE’28
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#contact"
              className="bg-red-500 hover:bg-red-600 text-white text-center font-semibold py-2 px-6 rounded-full w-40 transition-colors"
            >
              Contact Me
            </a>
            <a
              href="https://drive.google.com/drive/folders/161t-N7Z9grD4Xjtgpa8wPfSFvVhEv-XG?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black hover:bg-gray-300 font-semibold py-2 px-6 rounded-full w-40 border border-gray-500 text-center transition-colors"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Second column */}
        <div
          data-aos="flip-left"
          data-aos-delay="400"
          data-aos-duration="1200"
          className="rounded-full h-56 w-56 sm:h-80 sm:w-80 md:h-96 md:w-96 overflow-hidden shrink-0 border-2 border-white/15 shadow-[0_0_40px_-10px_rgba(239,68,68,0.3)]"
        >
          <img
            src="/mine.jpeg"
            alt="Dhananjay Mangal"
            className="w-full h-full object-cover object-[50%_18%] scale-[1.32] translate-x-[8%]"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
