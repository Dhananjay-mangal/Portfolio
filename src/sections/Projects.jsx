import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import project from "../assets/constant";
import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div
      id="projects"
      className="flex flex-col items-center justify-center min-h-screen pt-20 pb-14 px-4"
    >
      <link rel="stylesheet" href="/project.css" />
      <h1 className="p-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 text-5xl sm:text-6xl font-bold mb-8 text-center">
        Projects
      </h1>
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-7 w-full max-w-6xl auto-rows-fr"
        data-aos="fade-up"
        data-aos-delay="300"
        data-aos-duration="1000"
      >
        {project.map((item, idx) => (
          <ProjectCard data={item} b={idx} key={item.id || item.name} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
