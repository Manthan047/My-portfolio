
import React from 'react';
import { Education, Project, Experience, Skill } from './types';

export const PERSONAL_INFO = {
  name: "Manthan Gamit",
  role: "IT Engineering Student",
  college: "L.D. College Of Engineering",
  email: "gamitmanthan132@gmail.com",
  phone: "+91 9023388583",
  linkedin: "https://linkedin.com/in/manthan-gamit",
  github: "https://github.com/gamit-manthan",
  location: "Ahmedabad, India"
};

export const EDUCATION_DATA: Education[] = [
  {
    examination: "Graduation",
    university: "GTU (IT)",
    institute: "LDCE Ahmedabad",
    year: "2022-26",
    score: "7.18 CPI"
  },
  {
    examination: "HSC",
    university: "GSEB",
    institute: "Technical High School",
    year: "2022",
    score: "63.07%"
  },
  {
    examination: "SSC",
    university: "GSEB",
    institute: "Technical High School",
    year: "2020",
    score: "74.5%"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "FitWell – Complete Health & Wellness Guide",
    description: "A comprehensive health and wellness platform designed to help users improve their physical and mental wellbeing. Offers trusted knowledge on nutrition, daily exercise routines, and mental health solutions, while enabling users to track workout progress.",
    tags: ["ReactJS", "Wellness", "Full Stack"]
  },
  {
    title: "Funding Predictor AI Model",
    description: "An AI-powered funding predictor that intelligently analyzes inputs such as industry vertical, city, location, investment type, and date to accurately estimate expected funding amounts for startups.",
    tags: ["AI/ML", "Python", "Data Analysis"]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "React js Intern",
    company: "Infolabz IT Services Pvt. Ltd.",
    period: "Recent",
    description: "Gained hands-on experience with the fundamentals of React.js, focusing on components, props, and state management. Worked on API integration and deepened understanding of asynchronous JavaScript operations."
  },
  {
    role: "Cybersecurity Intern",
    company: "CDAC Noida",
    period: "2-Week Intensive",
    description: "Gained knowledge of network security, threats, and core principles. Hands-on experience using security tools and real-world techniques to mitigate cyber threats."
  }
];

export const SKILLS_DATA: Skill[] = [
  {
    category: "Languages",
    items: ["Java", "Javascript", "HTML/CSS"]
  },
  {
    category: "Tools & Libraries",
    items: ["ReactJS", "NodeJS", "MongoDB", "Tailwind CSS"]
  }
];

export const INTERESTS = ["Web Development", "Cyber Security"];
export const HOBBIES = ["Playing Chess", "Listening to Music"];
