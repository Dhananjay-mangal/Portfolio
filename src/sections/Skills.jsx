const rowOne = [
  "C",
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "HTML5",
  "CSS3",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
];

const rowTwo = [
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "REST APIs",
  "JWT",
  "PM2",
  "NGINX",
  "Git",
  "GitHub",
  "Linux",
  "Cloudinary",
  "Postman",
  "Material UI",
];

const renderTags = (items, prefix) => (
  <div>
    {items.map((item) => (
      <span key={`${prefix}-${item}`}>{item}</span>
    ))}
  </div>
);

const Skills = () => {
  return (
    <div
      id="skills"
      className="flex flex-col items-center justify-center min-h-screen overflow-hidden pt-20 pb-12"
    >
      <h1 className="p-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 text-5xl sm:text-6xl font-bold text-center">
        Skills
      </h1>
      <div className="skills pt-6">
        <link rel="stylesheet" href="/styles.css" />
        <div className="scroll" style={{ "--time": "22s" }}>
          {renderTags(rowOne, "r1a")}
          {renderTags(rowOne, "r1b")}
        </div>
        <div className="scroll" style={{ "--time": "28s" }}>
          {renderTags(rowTwo, "r2a")}
          {renderTags(rowTwo, "r2b")}
        </div>
        <div className="scroll" style={{ "--time": "25s" }}>
          {renderTags([...rowOne.slice(0, 6), ...rowTwo.slice(0, 6)], "r3a")}
          {renderTags([...rowOne.slice(0, 6), ...rowTwo.slice(0, 6)], "r3b")}
        </div>

        <div className="scroll imgBox" style={{ "--time": "25s" }}>
          <div>
            <img src="./skillsicon/html.png" alt="HTML5" />
            <img src="./skillsicon/css-3.png" alt="CSS3" />
            <img src="./skillsicon/js.png" alt="JavaScript" />
            <img src="./skillsicon/react.png" alt="React.js" />
            <img src="./skillsicon/node.png" alt="Node.js" />
            <img src="./skillsicon/express.png" alt="Express.js" />
            <img src="./skillsicon/rest.png" alt="REST API" />
            <img src="./skillsicon/docker.webp" alt="Docker" />
          </div>
          <div>
            <img src="./skillsicon/html.png" alt="HTML5" />
            <img src="./skillsicon/css-3.png" alt="CSS3" />
            <img src="./skillsicon/js.png" alt="JavaScript" />
            <img src="./skillsicon/react.png" alt="React.js" />
            <img src="./skillsicon/node.png" alt="Node.js" />
            <img src="./skillsicon/express.png" alt="Express.js" />
            <img src="./skillsicon/rest.png" alt="REST API" />
            <img src="./skillsicon/docker.webp" alt="Docker" />
          </div>
        </div>

        <div className="scroll imgBox" style={{ "--time": "25s" }}>
          <div>
            <img src="./skillsicon/git.png" alt="Git" />
            <img src="./skillsicon/mui.png" alt="Material UI" />
            <img src="./skillsicon/tailwind.png" alt="Tailwind CSS" />
            <img src="./skillsicon/mongodb.png" alt="MongoDB" />
            <img src="./skillsicon/bootstrap.png" alt="Bootstrap" />
            <img src="./skillsicon/c.png" alt="C" />
            <img src="./skillsicon/cpp.png" alt="C++" />
            <img src="./skillsicon/python.png" alt="Python" />
          </div>
          <div>
            <img src="./skillsicon/git.png" alt="Git" />
            <img src="./skillsicon/mui.png" alt="Material UI" />
            <img src="./skillsicon/tailwind.png" alt="Tailwind CSS" />
            <img src="./skillsicon/mongodb.png" alt="MongoDB" />
            <img src="./skillsicon/bootstrap.png" alt="Bootstrap" />
            <img src="./skillsicon/c.png" alt="C" />
            <img src="./skillsicon/cpp.png" alt="C++" />
            <img src="./skillsicon/python.png" alt="Python" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
