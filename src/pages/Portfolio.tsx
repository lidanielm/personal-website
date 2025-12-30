// import ATX from '../assets/ATX.png';
// import REDIS from '../assets/redis-logo.png';
// import PHILASUGBELL from '../assets/bell.png';
// import GRAYPERSONICON from '../assets/gray-person-icon.png';

export default function Portfolio() {
	const ATX = "https://atxmarkets.com";
	const REDIS = "https://redis.com";
	const PHILASUGBELL = "https://philasug.com";
	const GRAYPERSONICON = "https://gray-person-icon.com";

	const projects = [
		{
			name: "ATX Markets",
			description:
				"ATX Markets is a recreational fictional stock trading platform. This application allows users to trade fictional stocks with fictional currency, view their portfolio, and compete with other users in real-time. It uses Svelte and Tailwind for the frontend, and Python and Supabase for the backend.",
			image: ATX,
			tags: ["JavaScript", "Python", "Machine Learning"],
			startDate: "Jan 2024",
			endDate: "Present",
			classNames: ["atx"],
			style: {
				color: "black",
				borderRadius: "10px",
			},
		},
		{
			name: "Redis Client",
			description:
				"This Redis client is a command-line interface that allows users to interact with a Redis server. It supports basic Redis commands, uses the RESP protocol, and is written in Go.",
			image: REDIS,
			tags: ["Go"],
			startDate: "Jun 2024",
			classNames: ["redis"],
			endDate: "Jun 2024",
			style: {
				color: "black",
			},
		},
		{
			name: "Personal Website",
			description:
				"This website is a personal portfolio site built with React, containing information about me and my portfolio. I have a blog that's going to be updated soon (hopefully).",
			image: GRAYPERSONICON,
			tags: ["React", "Tailwind"],
			startDate: "Jun 2024",
			classNames: ["personal-website"],
			endDate: "Present",
			style: {
				color: "black",
			},
		},
		{
			name: "PhilaSUG Website",
			description:
				"The Philadelphia SAS Users Group (PhilaSUG) website is a site built with React and Tailwind that features information about the group, upcoming events, and resources for SAS users in the greater Philadelphia area.",
			image: PHILASUGBELL,
			tags: ["React", "Tailwind"],
			startDate: "Jun 2024",
			classNames: ["philasug"],
			endDate: "Aug 2024",
			style: {
				color: "black",
			},
		},
	];

	return (
		<div>
			<div className="w-1/2 mx-auto flex flex-col justify-center items-center mb-5">
				{projects.map((project) => (
					<div key={project.name}>
						<h3>{project.name}</h3>
						<p>{project.description}</p>
						{/* <img src={project.image} alt={project.name} /> */}
						<p>{project.tags.join(", ")}</p>
						<p>
							{project.startDate} - {project.endDate}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
