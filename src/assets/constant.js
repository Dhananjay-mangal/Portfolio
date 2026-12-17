import currency from "../assets/project/currency.png";
import portfolio from "../assets/project/portfolio.png";
import ayurveda from "../assets/project/ayurveda.png";
import coding from "../assets/project/coding.png";
import todo from "../assets/project/image.png";
import express from "/skillsicon/express.png";
import git from "/skillsicon/git.png";
import mongodb from "/skillsicon/mongodb.png";
import docker from "/skillsicon/docker.webp";
import tailwind from "/skillsicon/tailwind.png";
import node from "/skillsicon/node.png";
import js from "/skillsicon/js.png";
import react from "/skillsicon/react.png";
import rest from "/skillsicon/rest.png";

const project = [
  {
    id: "coding-platform",
    name: "CodingPlatform",
    img: coding,
    content:
      "Scalable online coding judge supporting 5 languages (C, C++, Java, Python, JS) with isolated Docker container pools, 15+ JWT-secured REST endpoints, and GCP VM deployment via PM2 & NGINX.",
    icons: [docker, react, tailwind, mongodb, node, express, git],
    git: "https://github.com/Dhananjay-mangal/CodingPlatform",
  },
  {
    id: "todoflow",
    name: "TodoFlow",
    img: todo,
    content:
      "Full-stack task management app built with MERN stack featuring JWT authentication, bcrypt hashing, role-protected CRUD APIs, and Multer + Cloudinary integration for cloud media uploads.",
    icons: [react, tailwind, js, mongodb, node, express],
    git: "https://github.com/Dhananjay-mangal/Todo-backend",
    link: "https://task-manager-blond-gamma-79.vercel.app/",
  },
  {
    id: "ayurveda-health",
    name: "Ayurveda Health Assessment",
    img: ayurveda,
    content:
      "Human Body Prakriti Analysis System that evaluates physical and mental traits through an interactive questionnaire to determine an individual’s Ayurvedic dosha (Vata, Pitta, Kapha).",
    icons: [react, tailwind, js, node, express],
    git: "https://github.com/Dhananjay-mangal/prakrit-analysis",
    link: "https://prakrit-analysis.vercel.app/",
  },
  {
    id: "personal-portfolio",
    name: "Personal Portfolio",
    img: portfolio,
    content:
      "Responsive developer portfolio built with React, Tailwind CSS, Material UI, and Framer Motion/AOS animations, featuring EmailJS contact integration and showcase sections.",
    icons: [react, tailwind, js],
    git: "https://github.com/Dhananjay-mangal/Portfolio",
    link: "https://dhananjay-mangal-portfolio.vercel.app/",
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    img: currency,
    content:
      "Real-time currency conversion web app built with React, Tailwind CSS, and the ExchangeRate REST API, offering instant multi-currency calculations in a clean responsive UI.",
    icons: [react, tailwind, js, rest],
    git: "https://github.com/Dhananjay-mangal/Currency-Converter",
    link: "https://currency-converter-ten-inky.vercel.app/",
  },
];

export default project;
