export type Project = {
	title: string;
	description: string;
	technologies: string[];
	date: string;
	imageSrc: string;
	imageAlt: string;
	demoUrl?: string;
	githubUrl?: string;
};

import doomersImg from "../assets/doomers.png";
import pennDegreePlanImg from "../assets/pdp.png";
import instaliteImg from "../assets/instalite.png";
import cruciverbalizeImg from "../assets/cruciverbalize.png";
import pennOSImg from "../assets/pennos.png";
import financialResearchPlatformImg from "../assets/frp.png";

export const projects: Project[] = [
	{
		title: "PennOS",
		description: "PennOS is a custom Unix-style operating system with multilevel process scheduling, signal handling, and concurrency control.",
		technologies: ["C", "Linux"],
		date: "Mar 2025 - May 2025",
		imageSrc: pennOSImg,
		imageAlt: "PennOS",
		demoUrl: "",
		githubUrl: "",
	},
	{
		title: "Doomer Search",
		description: "Built a distributed search engine in Java that crawls the web, computes optimized PageRank, and serves a web UI/API for ranked full‑text search.",
		technologies: ["Distributed systems", "Java", "AWS EC2", "Bash", "HTML/CSS/JS", "Git"],
		date: "May 2025 - Aug 2025",
		imageSrc: doomersImg,
		imageAlt: "Doomer Search",
		demoUrl: "",
		githubUrl: "",
	},
	{
		title: "Financial Research Platform",
		description: "AI research assistant that uses semantic search and LLM reasoning to answer financial questions by searching across SEC filings, earnings transcripts, and news articles.",
		technologies: ["React", "Node.js", "TypeScript"],
		date: "Nov 2025 - Dec 2025",
		imageSrc: financialResearchPlatformImg,
		imageAlt: "Financial Research Platform",
		demoUrl: "",
		githubUrl: "https://github.com/lidanielm/financial-research-platform",
	},
	{
		title: "Instalite",
		description: "A full-stack Instagram-style platform with a React frontend and Node.js REST API, featuring DynamoDB-backed authentication, social-graph–based feed ranking and friend recommendations via Kafka and Spark, and natural-language search over posts and profiles using RAG with the OpenAI API.",
		technologies: ["React", "Node.js", "DynamoDB", "Kafka", "Spark", "OpenAI", "RAG"],
		date: "Apr 2025 - May 2025",
		imageSrc: instaliteImg,
		imageAlt: "Instalite",
		demoUrl: "",
		githubUrl: "",
	},
	{
		title: "PennDegreePlan",
		description: "A degree-planning tool for students at the University of Pennsylvania to organize their coursework and see their progress towards graduation.",
		technologies: ["React", "Node.js", "TypeScript"],
		date: "Ongoing",
		imageSrc: pennDegreePlanImg,
		imageAlt: "PennDegreePlan",
		demoUrl: "penndegreeplan.com",
		githubUrl: "https://github.com/pennlabs/penn-courses",
	},
	{
		title: "Cruciverbalize",
		description: "A platform for creating and solving crossword puzzles.",
		technologies: ["React", "Node.js", "TypeScript"],
		date: "Ongoing",
		imageSrc: cruciverbalizeImg,
		imageAlt: "Cruciverbalize",
		demoUrl: "cruciverbalize.com",
		githubUrl: "https://github.com/lidanielm/cruciverbalize",
	}
];

