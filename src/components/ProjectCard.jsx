/* eslint-disable react/prop-types */
import { Button } from "@mui/material";
import { FaGithub } from "react-icons/fa";
import { TbLogin2 } from "react-icons/tb";

const ProjectCard = ({ data }) => {
  return (
    <div className="h-full w-full">
      <div className="project-card-sm">
        <div className="card-border-gradient" />
        <div className="card-container">
          <div className="wrapper flex flex-col-reverse sm:flex-row gap-4 items-center flex-1">
            <div className="flex flex-col justify-start self-start sm:w-[40%]">
              <h2>{data.name}</h2>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-5">
                {data.content}
              </p>
            </div>
            <div className="w-full sm:w-[60%] flex-shrink-0">
              <div className="w-full h-44 sm:h-48 rounded-lg overflow-hidden bg-neutral-950/80 flex items-center justify-center">
                <img
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.02]"
                  src={data.img}
                  alt={data.name}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row w-full items-center justify-between gap-3 pt-1">
            <div className="tech-stack flex flex-wrap gap-2.5 justify-center sm:justify-start">
              {data.icons.map((icon, idx) => (
                <img
                  key={`${data.id}-tech-${idx}`}
                  src={icon}
                  alt={`${data.name} tech ${idx + 1}`}
                  className="w-7 h-7 object-contain"
                />
              ))}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex items-center gap-3">
                {data.git && (
                  <a
                    title="GitHub Repository"
                    href={data.git}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 hover:text-white transition-colors"
                  >
                    <FaGithub className="h-7 w-7" />
                  </a>
                )}
                {data.link && (
                  <a
                    title="Live Demo"
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 hover:text-purple-400 transition-colors"
                  >
                    <TbLogin2 className="h-7 w-7" />
                  </a>
                )}
              </div>

              <div className="flex gap-2.5 sm:hidden items-center">
                {data.git && (
                  <Button
                    variant="outlined"
                    size="small"
                    href={data.git}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Button>
                )}
                {data.link && (
                  <Button
                    variant="outlined"
                    size="small"
                    href={data.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Hosted Live
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
