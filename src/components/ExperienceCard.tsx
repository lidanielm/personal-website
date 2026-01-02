import type { ReactNode } from "react";

interface ExperienceCardProps {
	title: string;
	company: string;
	startDate: string;
	endDate: string;
	description: string;
	logo: ReactNode;
}

export default function ExperienceCard({
	title,
	company,
	startDate,
	endDate,
	description,
	logo,
}: ExperienceCardProps) {
	return (
		<div className="bg-gray-50 grid grid-cols-[5rem_1fr_auto] grid-rows-[auto_auto] items-start gap-x-6 w-full rounded-lg shadow-md p-4 border border-gray-200 transition duration-300 ease-in-out hover:translate-x-5">
			<div className="w-20 h-20 flex items-start justify-start overflow-hidden row-span-2">
				{logo}
			</div>
			<div className="flex flex-col min-w-0">
				<h3 className="text-lg font-semibold text-gray-800">{title}</h3>
				<span className="text-sm font-medium text-gray-600 mb-1">
					{company}
				</span>
			</div>
			<div className="flex flex-col items-end">
				<span className="text-sm text-gray-500 whitespace-nowrap">
					{startDate} - {endDate}
				</span>
			</div>
			{description && (
				<p className="text-sm text-gray-700 break-words whitespace-pre-line col-start-2 col-span-2">
					{description}
				</p>
			)}
		</div>
	);
}
