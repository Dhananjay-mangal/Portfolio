import { Globe, Linkedin } from "lucide-react";

// Imported logos
import ciscoLogo from "../assets/experience/cisco.jpeg";
import cybleLogo from "../assets/experience/cyble.jpg";
import dhagakartLogo from "../assets/experience/dhagakart.jpg";

const experiences = [
  {
    company: "Amazon",
  logo: "https://cdn.dribbble.com/userupload/8472055/file/still-e5f6fffe336f1bd541d22cd55a91cb24.gif?resize=400x0",
    title: "Software Development Engineer Intern",
    period: "July 2025 – Present",
    website: "https://www.amazon.com",
    linkedin: "https://www.linkedin.com/company/amazon/",
    points: [
      "Developed GenAI-powered template system for Manifest team.",
      "Designed scalable schema and improved template accuracy and automated validation."
    ],
    colorFrom: "from-blue-400/50",
    colorTo: "to-blue-700/70",
    badgeColor: "bg-blue-600/80",
    borderShadow: "shadow-blue-400/30",
  },
  {
    company: "Cisco",
    logo: ciscoLogo,
    title: "Software Engineering Intern",
    period: "May 2025 - Present",
    website: "https://www.cisco.com",
    linkedin: "https://www.linkedin.com/company/cisco/",
    points: [
      "Working in the AI Software and Platform team under Cisco Security Business Unit.",
      "Building and optimizing AI-powered solutions for enhanced product functionality.",
    ],
    colorFrom: "from-blue-400/50",
    colorTo: "to-blue-700/70",
    badgeColor: "bg-blue-600/80",
    borderShadow: "shadow-blue-400/30",
  },
  {
    company: "Cyble",
    logo: cybleLogo,
    title: "Software Engineering Intern",
    period: "Feb 2025 - May 2025",
    website: "https://cyble.com",
    linkedin: "https://www.linkedin.com/company/cyble-global/",
    points: [
      "Optimized client-side routing, reducing load time from 8.38s to 1.09s.",
      "Fixed routing to retain filters, improving usability in Cyble Hawk Dark Web Posts functionality.",
    ],
    colorFrom: "from-blue-400/50", // Same as Cisco
    colorTo: "to-blue-700/70", // Same as Cisco
    badgeColor: "bg-blue-600/80", // Same as Cisco
    borderShadow: "shadow-blue-400/30", // Same as Cisco
  },
  {
    company: "DhagaKart",
    logo: dhagakartLogo,
    title: "Software Engineering Intern",
    period: "Oct 2024 - Dec 2024",
    website: "https://dhagakart.com",
    linkedin: "https://www.linkedin.com/company/dhagakart/",
    points: [
      "Boosted website traffic by 20% and reduced page load time by 15%.",
      "Improved user experience with intuitive navigation and seamless workflows.",
    ],
    colorFrom: "from-blue-400/50", // Same as Cisco
    colorTo: "to-blue-700/70", // Same as Cisco
    badgeColor: "bg-blue-600/80", // Same as Cisco
    borderShadow: "shadow-blue-400/30", // Same as Cisco
  },
];

const Experience = () => (
  <section
    id="experience"
    className="pt-8 mb-8 min-h-screen bg-gradient-to-b from-background/95 to-card/80 flex-center"
  >
    <div className="mb-12 mt-4 flex flex-col items-center px-4 sm:px-2">
      <h1 className="p-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 text-4xl sm:text-6xl font-bold mb-1 text-center">
        Experience
      </h1>
      <p className="max-w-xl text-base sm:text-lg my-4 text-center animate-fade-in delay-200">
        A showcase of my professional journey, highlighting impactful
        contributions and achievements.
      </p>
    </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10 px-4 sm:px-6 xl:px-24 max-w-[1400px] mx-auto w-full place-items-center">
      {experiences.map((experience, index) => {
        // If last row and only one card, center it by spanning all columns
        const isLastRowSingle = experiences.length % 3 === 1 && index === experiences.length - 1;
        return (
          <div
            key={index}
            className={`relative rounded-xl bg-gradient-to-br ${experience.colorFrom} ${experience.colorTo} shadow-lg ${experience.borderShadow} group transition-transform hover:scale-[1.03] animate-fade-in ${isLastRowSingle ? 'xl:col-span-3' : ''}`}
            style={{ animationDelay: `${30 * (index + 1)}ms`, width: '100%', maxWidth: '370px', minHeight: '370px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div className="absolute inset-0 rounded-xl bg-white/20 backdrop-blur-sm pointer-events-none" />
            <div
              className={`absolute top-4 left-0 rounded-r-full ${experience.badgeColor} px-4 py-2 text-white font-bold text-sm shadow-md -translate-x-2 z-10`}
            >
              {experience.company}
            </div>
            <div className="relative flex flex-col h-full pt-14 pb-6 px-4 sm:px-6 z-10">
              <div className="absolute -top-10 right-6 shadow-lg bg-white rounded-full p-2 border-4 border-white/60 ring-2 ring-white/30">
                <img
                  src={experience.logo}
                  alt={`${experience.company} logo`}
                  className="w-20 h-20 rounded-full object-cover"
                />
              </div>
              <div className="mt-10 pr-2">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-semibold text-black">
                    {experience.title}
                  </span>
                </div>
                <div className="text-xs sm:text-sm mt-1 text-black">
                  {experience.period}
                </div>
                <div className="flex gap-3 mt-4">
                  <a
                    href={experience.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/70 hover:bg-primary/90 transition-colors border border-muted"
                    title="Company Website"
                  >
                    <Globe
                      size={18}
                      className="text-pink-600 group-hover:text-primary"
                    />
                  </a>
                  <a
                    href={experience.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white/70 hover:bg-primary/90 border border-muted transition-colors"
                    title="Company LinkedIn"
                  >
                    <Linkedin
                      size={18}
                      className="text-blue-600 group-hover:text-primary"
                    />
                  </a>
                </div>
                <ul className="mt-4 space-y-2 text-sm sm:text-base font-medium text-black list-disc list-inside">
                  {experience.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="animate-fade-in"
                      style={{ animationDelay: `${130 * (idx + 1)}ms` }}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
    

  </section>
);

export default Experience;
