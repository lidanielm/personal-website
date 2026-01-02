import type { Project } from "../data/projects";

type Props = {
	project: Project;
};

export default function ProjectCard({ project }: Props) {
	const {
		title,
		description,
		technologies,
		date,
		imageSrc,
		imageAlt,
		demoUrl,
		githubUrl,
	} = project;
	const hasGithubUrl = Boolean(githubUrl && githubUrl.trim().length > 0);

	return (
		<div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
			{imageSrc ? (
				<img
					src={imageSrc}
					alt={imageAlt || title}
					className="h-48 w-full object-cover"
					loading="lazy"
				/>
			) : null}

			<div className="flex flex-1 flex-col gap-3 p-5 text-left">
				<div className="flex items-start justify-between gap-3">
					<div>
						<h3 className="text-lg font-semibold text-slate-900">
							{title}
						</h3>
						<p className="text-sm text-slate-500">{date}</p>
					</div>
				</div>

				<p className="text-sm text-slate-700">{description}</p>

				{technologies.length > 0 && (
					<div className="flex flex-wrap gap-2">
						{technologies.map((tech) => (
							<span
								key={tech}
								className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
								{tech}
							</span>
						))}
					</div>
				)}

				<div className="mt-auto flex flex-wrap gap-3">
					{demoUrl && (
						<a
							href={demoUrl}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
							View Demo
						</a>
					)}
					{hasGithubUrl ? (
						<a
							href={githubUrl}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50">
							View GitHub
						</a>
					) : (
						<div className="group relative inline-flex">
							<span
								aria-disabled="true"
								className="inline-flex cursor-not-allowed items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-400">
								View GitHub
							</span>
							<span className="pointer-events-none absolute left-full top-1/2 z-10 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition duration-300 group-hover:opacity-100">
								Repo is private
							</span>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
