import CitadelLogo from "../assets/citsec.png";
import PennLogo from "../assets/penn.png";
import PhilaSUGLogo from "../assets/philasug.png";

export type LogoInfo = {
    src: string;
    alt: string;
    className?: string;
};

export type WorkExperience = {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
    logo: LogoInfo;
};

export const workExperiences: WorkExperience[] = [
    {
        title: "Incoming Software Engineering Intern",
        company: "Citadel Securities",
        startDate: "Jun 2025",
        endDate: "Aug 2025",
        description: "TBD",
        logo: {
            src: CitadelLogo,
            alt: "Citadel Securities",
            className: "w-full h-full object-contain",
        },
    },
    {
        title: "Machine Learning Research Assistant",
        company: "University of Pennsylvania — Professor Sheth and Professor Bernardi",
        startDate: "May 2025",
        endDate: "Aug 2025",
        description:
            "Designed and trained a deep learning model in PyTorch to learn basis functions for spectral reconstruction.",
        logo: {
            src: PennLogo,
            alt: "University of Pennsylvania",
            className: "w-full h-full object-contain scale-150 origin-center",
        },
    },
    {
        title: "Frontend Developer",
        company: "PhilaSUG",
        startDate: "Jun 2024",
        endDate: "Aug 2024",
        description:
            "Developed the Philadelphia SAS Users Group (PhilaSUG) website, providing resources for SAS users in the greater Philadelphia area.",
        logo: {
            src: PhilaSUGLogo,
            alt: "PhilaSUG",
            className: "w-full h-full object-contain scale-90 origin-center",
        },
    },
    {
        title: "Head Teaching Assistant — Discrete Mathematics (CIS 1600)",
        company: "University of Pennsylvania",
        startDate: "Jan 2024",
        endDate: "Dec 2025",
        description:
            "Led staff of 80 TAs across 6 semesters, teaching recitations and holding office hours weekly.",
        logo: {
            src: PennLogo,
            alt: "University of Pennsylvania",
            className: "w-full h-full object-contain scale-150 origin-center",
        },
    },
];

