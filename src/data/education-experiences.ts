import PennLogo from "../assets/penn.png";
import type { LogoInfo } from "./work-experiences";

export type EducationExperience = {
	title: string;
	company: string;
	startDate: string;
	endDate: string;
	description: string;
	logo: LogoInfo;
};

export const educationExperiences: EducationExperience[] = [
	{
		title: "Master of Science in Computer Science",
		company: "University of Pennsylvania",
		startDate: "Aug 2025",
		endDate: "May 2027",
		description:
			"GPA: 4.0/4.0\nRelevant coursework: Machine Learning, Computer Systems, and Big Data Analytics",
		logo: {
			src: PennLogo,
			alt: "University of Pennsylvania",
			className: "w-full h-full object-contain scale-150 origin-center",
		},
	},
	{
		title: "Bachelor of Science in Engineering",
		company: "University of Pennsylvania",
		startDate: "Aug 2023",
		endDate: "May 2027",
		description:
			"GPA: 3.9/4.0\nMajor in Computer Science with a minor in Mathematics, concentrating in machine learning and AI",
		logo: {
			src: PennLogo,
			alt: "University of Pennsylvania",
			className: "w-full h-full object-contain scale-150 origin-center",
		},
	},
];

