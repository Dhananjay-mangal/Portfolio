import { useEffect } from "react";
import hello from "../../hello.json";
import Lottie from "lottie-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaGithub, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";

const profiles = [
  {
    name: "GitHub",
    handle: "@Dhananjay-mangal",
    subtitle: "Projects & Open Source",
    url: "https://github.com/Dhananjay-mangal",
    icon: FaGithub,
    accent: "hover:border-white/50 hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.25)]",
    iconColor: "text-white",
  },
  {
    name: "LinkedIn",
    handle: "Dhananjay Mangal",
    subtitle: "Professional Profile",
    url: "https://www.linkedin.com/in/dhananjay-mangal-857a75325/",
    icon: FaLinkedin,
    accent: "hover:border-sky-400/60 hover:shadow-[0_0_20px_-5px_rgba(56,189,248,0.3)]",
    iconColor: "text-sky-400",
  },
  {
    name: "LeetCode",
    handle: "@Dhananjay_coder",
    subtitle: "DSA & Problem Solving",
    url: "https://leetcode.com/u/Dhananjay_coder/",
    icon: SiLeetcode,
    accent: "hover:border-amber-400/60 hover:shadow-[0_0_20px_-5px_rgba(251,191,36,0.3)]",
    iconColor: "text-amber-400",
  },
  {
    name: "Codeforces",
    handle: "@dhananjaymangalkrl",
    subtitle: "Competitive Programming",
    url: "https://codeforces.com/profile/dhananjaymangalkrl",
    icon: SiCodeforces,
    accent: "hover:border-blue-400/60 hover:shadow-[0_0_20px_-5px_rgba(96,165,250,0.3)]",
    iconColor: "text-blue-400",
  },
  {
    name: "CodeChef",
    handle: "@witty_otter_85",
    subtitle: "2★ Rated • Peak 1510",
    url: "https://www.codechef.com/users/witty_otter_85",
    icon: SiCodechef,
    accent: "hover:border-orange-400/60 hover:shadow-[0_0_20px_-5px_rgba(251,146,60,0.3)]",
    iconColor: "text-orange-400",
  },
];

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
              <span className="text-white font-semibold">IIIT Kota</span>{" "}
              (B.Tech CSE &apos;28, GPA: 8.89/10) specializing in full-stack
              development and scalable backend systems with{" "}
              <span className="text-white font-medium">
                React.js, Node.js, Express.js, MongoDB, and Docker
              </span>
              .
            </p>
            <p>
              With{" "}
              <span className="text-white font-medium">
                500+ DSA problems solved
              </span>{" "}
              and a{" "}
              <span className="text-white font-medium">
                2★ rating (1510) on CodeChef
              </span>
              , I enjoy turning complex engineering and algorithmic challenges
              into clean, reliable software.
            </p>
          </div>
        </div>

        {/* Coding & Developer Profiles */}
        <div className="w-full mt-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-white mb-5">
            Developer &amp; Coding Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {profiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-3.5 rounded-xl border border-white/10 bg-neutral-900/90 px-4 py-3.5 transition-all duration-300 hover:-translate-y-1 ${profile.accent}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                      <Icon className={`text-2xl ${profile.iconColor}`} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-white truncate">
                        {profile.name}
                      </h3>
                      <p className="text-xs text-purple-300 truncate">
                        {profile.handle}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {profile.subtitle}
                      </p>
                    </div>
                  </div>
                  <FaExternalLinkAlt className="text-sm text-slate-500 group-hover:text-white shrink-0 transition-colors" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
