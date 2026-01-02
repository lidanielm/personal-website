import ExperienceCard from "../components/ExperienceCard";
import { workExperiences } from "../data/work-experiences";
import { educationExperiences } from "../data/education-experiences";
import { useEffect } from "react";

export default function Experience() {
	useEffect(() => {
		document.title = "Experience | Daniel Li";
	}, []);

	return (
		<div className="w-1/2 mx-auto">
			<div className="flex flex-col justify-center items-stretch mb-10">
				<h2 className="text-3xl self-start mb-3 font-semibold">
					Experience
				</h2>
				<div className="flex flex-col gap-2 w-full">
					{workExperiences.map((experience) => (
						<ExperienceCard
							key={`${experience.company}-${experience.title}-${experience.startDate}-${experience.endDate}`}
							title={experience.title}
							company={experience.company}
							startDate={experience.startDate}
							endDate={experience.endDate}
							description={experience.description}
							logo={
								<img
									src={experience.logo.src}
									alt={experience.logo.alt}
									className={`w-full h-full object-contain ${
										experience.logo.className ?? ""
									}`}
								/>
							}
						/>
					))}
				</div>
			</div>
			<div className="flex flex-col justify-center items-stretch mb-8">
				<h2 className="text-3xl self-start font-semibold mb-3">
					Education
				</h2>
				<div className="flex flex-col gap-2 w-full">
					{educationExperiences.map((experience) => (
						<ExperienceCard
							key={`${experience.company}-${experience.title}-${experience.startDate}-${experience.endDate}`}
							title={experience.title}
							company={experience.company}
							startDate={experience.startDate}
							endDate={experience.endDate}
							description={experience.description}
							logo={
								<img
									src={experience.logo.src}
									alt={experience.logo.alt}
									className={`w-full h-full object-contain ${
										experience.logo.className ?? ""
									}`}
								/>
							}
						/>
					))}
				</div>
			</div>
			<p className="mb-10 flex justify-center items-center">
				Check out my&nbsp;
				<a
					rel="me"
					href="https://www.linkedin.com/in/lidanielm/"
					className="text-blue-500 hover:text-blue-700">
					resume
				</a>
				&nbsp;here!
			</p>
		</div>
	);
}
