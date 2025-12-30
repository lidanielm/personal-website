import Portfolio from "./Portfolio";
import ExperienceCard from "../components/ExperienceCard";
import CitadelLogo from "../assets/citsec.png";
import PennLogo from "../assets/penn.png";
import PhilaSUGLogo from "../assets/philasug.png";

export default function Experience() {
	const experiences = [
		{
			title: "Incoming Software Engineering Intern",
			company: "Citadel Securities",
			startDate: "Jun 2025",
			endDate: "Aug 2025",
			description: "",
			logo: (
				<img
					src={CitadelLogo}
					alt="Citadel Securities"
					className="w-full h-full object-contain"
				/>
			),
		},
		{
			title: "Machine Learning Research Assistant",
			company:
				"University of Pennsylvania — Professor Sheth and Professor Bernardi",
			startDate: "May 2025",
			endDate: "Aug 2025",
			description: "",
			logo: (
				<img
					src={PennLogo}
					alt="University of Pennsylvania"
					className="w-full h-full object-contain scale-150 origin-center"
				/>
			),
		},
		{
			title: "Frontend Developer",
			company: "PhilaSUG",
			startDate: "Jun 2024",
			endDate: "Aug 2024",
			description:
				"Developed the Philadelphia SAS Users Group (PhilaSUG) website, providing resources for SAS users in the greater Philadelphia area.",
			logo: (
				<img
					src={PhilaSUGLogo}
					alt="PhilaSUG"
					className="w-full h-full object-contain scale-90 origin-center"
				/>
			),
		},
		{
			title: "Head Teaching Assistant — Discrete Mathematics (CIS 1600)",
			company: "University of Pennsylvania",
			startDate: "Jan 2024",
			endDate: "Dec 2025",
			description:
				"Led staff of 80 TAs across 6 semesters, teaching recitations and holding office hours weekly.",
			logo: (
				<img
					src={PennLogo}
					alt="University of Pennsylvania"
					className="w-full h-full object-contain scale-150 origin-center"
				/>
			),
		},
	];

	return (
		<div className="w-1/2 mx-auto">
			<div className="flex flex-col justify-center items-start mb-10">
				<h2 className="text-2xl self-start mb-3">Experience</h2>
				<div className="flex flex-col gap-2">
					{experiences.map((experience) => (
						<ExperienceCard
							key={`${experience.company}-${experience.title}-${experience.startDate}-${experience.endDate}`}
							title={experience.title}
							company={experience.company}
							startDate={experience.startDate}
							endDate={experience.endDate}
							description={experience.description}
							logo={experience.logo}
						/>
					))}
				</div>
			</div>
			<div className="flex flex-col justify-center items-start mb-10">
				<h2 className="text-2xl self-start">Education</h2>
				<div className="mb-5">
					<div className="flex flex-row items-start justify-between relative">
						<div>
							<h2 className="m-0 text-xl">
								Bachelor of Science in Engineering
							</h2>
							<h4 className="mt-1.5 mb-0 text-base font-normal">
								University of Pennsylvania
							</h4>
						</div>
						<div className="absolute top-0 right-0 m-0">
							Aug 2023 - May 2027
						</div>
					</div>
					<p className="mx-6 leading-tight mt-1.5 mb-0">
						GPA: 4.0/4.0
					</p>
					<p className="mx-6 leading-tight mt-1.5 mb-0">
						Major in Computer Science with a minor in Mathematics,
						concentrating in machine learning and AI.
					</p>
					<p className="mx-6 leading-tight mt-1.5 mb-0">
						Relevant coursework: Data Structures & Algorithms,
						Machine Learning, Computer Systems, and Big Data
						Analytics.
					</p>
				</div>
			</div>
			<div className="flex flex-col justify-center items-start mb-10">
				<h2 className="text-2xl self-start">Portfolio</h2>
				<Portfolio />
			</div>
		</div>
	);
}
