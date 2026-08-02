import currency from "../assets/project/currency.png";
import portfolio from "../assets/project/portfolio.png";
import ayurveda from "../assets/project/ayurveda.png";
import coding from "../assets/project/coding.png";
import todo from "../assets/project/image.png";
import html from "/skillsicon/html.png";
import css from "/skillsicon/css-3.png";
import js from "/skillsicon/js.png";
import react from "/skillsicon/react.png";
import bootstrap from "/skillsicon/bootstrap.png";
import express from "/skillsicon/express.png";
import git from "/skillsicon/git.png";
import mongodb from "/skillsicon/mongodb.png";
import docker from "/skillsicon/docker.webp";
import rest from "/skillsicon/rest.png";
import tailwind from "/skillsicon/tailwind.png";
import node from "/skillsicon/node.png";
import c from "/skillsicon/c.png";
import cpp from "/skillsicon/cpp.png";
import python from "/skillsicon/python.png";
const project = [
  {
    name: "Ayurveda Health Assessment",
    img: ayurveda,
    content:
      "The Human Body Prakriti Analysis System determines an individual’s Ayurvedic body type (Vata, Pitta, Kapha) through a questionnaire analyzing physical and mental traits.",
    icons: [react, tailwind, js, node, express],
    git: "https://github.com/Dhananjay-mangal/prakrit-analysis",
    link: "https://prakrit-analysis.vercel.app/",
  },
  {
    name: "Todo List",
    img: todo,
    content:
      "A full-stack task management application built with React, Tailwind CSS, Node.js, Express.js, and MongoDB. Features secure JWT authentication, bcrypt password hashing, role-based API authorization, CRUD operations, and a responsive user interface for efficient task organization.",
    icons: [react, tailwind, js, mongodb, node, express],
    git: "https://github.com/Dhananjay-mangal/Todo-backend",
    link: "https://task-manager-blond-gamma-79.vercel.app/",
  },
  {
    name: "Coding Platform",
    img: coding,
    content:
      "Built a full-stack online judge that enables users to solve coding problems with Docker-based code execution, secure authentication, and an admin dashboard for problem management.",
    icons: [docker, react, tailwind, mongodb, node, express, git],
    git: "https://github.com/Dhananjay-mangal/CodingPlatform",
  },
  {
    name: "Personal Portfolio",
    img: portfolio,
    content:
      "Designed and developed a personal portfolio website using React and Tailwind CSS, showcasing responsive design and a seamless user experience.Integrated EmailJS to facilitate  communication",
    icons: [react, tailwind, js],
    git: "https://github.com/Dhananjay-mangal/Portfolio",
    link: "https://dhananjay-mangal-portfolio.vercel.app/",
  },
  {
    name: "Currency Converter",
    img: currency,
    content:
      "A web application built using React, Tailwind CSS, and the ExchangeRate API. It allows users to convert currencies in real-time, providing a user-friendly interface for seamless currency conversion.",
    icons: [react, tailwind, mongodb, node, express],
    git: "https://github.com/Dhananjay-mangal/Currency-Converter",
    link: "https://currency-converter-ten-inky.vercel.app/",
  },

];
export default project;
