// import ATX from '../assets/ATX.png';
// import REDIS from '../assets/redis-logo.png';
// import PHILASUGBELL from '../assets/bell.png';
// import GRAYPERSONICON from '../assets/gray-person-icon.png';
import { useEffect } from "react";
import ProjectCard from "../components/Project";
import { projects } from "../data/projects";

export default function Portfolio() {
	useEffect(() => {
		document.title = "Portfolio | Daniel Li";
	}, []);

	return (
		<section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
			{/* <header className="text-left">
				<h1 className="text-3xl font-bold text-slate-900">Portfolio</h1>
			</header> */}

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
				{projects.map((project) => (
					<ProjectCard key={project.title} project={project} />
				))}
			</div>
		</section>
	);
}
