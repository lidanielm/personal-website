import React from "react";
import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

type BlogTopic = "CS" | "Misc";

type BlogPostMeta = {
	id: string;
	title: string;
	date: string; // YYYY-MM-DD
	topic: BlogTopic;
	excerpt: string;
};

const posts: BlogPostMeta[] = [
	{
		id: "post-1",
		title: "what!?!?",
		date: "2026-01-01",
		topic: "Misc",
		excerpt: "New year, new me!",
	},
];

function formatDate(isoDate: string) {
	const d = new Date(`${isoDate}T00:00:00`);
	return d.toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "2-digit",
	});
}

export default function Blog() {
	useEffect(() => {
		document.title = "Blog | Daniel Li";
	}, []);

	const topics = useMemo(() => {
		const unique = Array.from(new Set(posts.map((p) => p.topic))).sort();
		return ["All", ...unique] as Array<"All" | BlogTopic>;
	}, []);

	const [selectedTopic, setSelectedTopic] = React.useState<"All" | BlogTopic>(
		"All"
	);
	const [query, setQuery] = React.useState("");

	const filteredPosts = useMemo(() => {
		const q = query.trim().toLowerCase();
		return posts
			.filter((post) =>
				selectedTopic === "All" ? true : post.topic === selectedTopic
			)
			.filter((post) =>
				q.length === 0 ? true : post.title.toLowerCase().includes(q)
			)
			.slice()
			.sort((a: BlogPostMeta, b: BlogPostMeta) =>
				b.date.localeCompare(a.date)
			);
	}, [query, selectedTopic]);

	return (
		<section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6">
			<header className="text-left">
				<h1 className="text-3xl font-bold text-slate-900">Blog</h1>
				<p className="mt-2 max-w-2xl text-sm text-slate-600">
					Notes on things I’m building and learning.
				</p>
			</header>

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="flex flex-wrap gap-2">
					{topics.map((topic) => {
						const isActive = topic === selectedTopic;
						return (
							<button
								key={topic}
								onClick={() => setSelectedTopic(topic)}
								className={`rounded-full px-3 py-1 text-sm font-semibold transition ${
									isActive
										? "bg-slate-900 text-white hover:bg-slate-800"
										: "bg-slate-100 text-slate-700 hover:bg-slate-200"
								}`}>
								{topic}
							</button>
						);
					})}
				</div>

				<input
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Search posts…"
					className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-slate-300 sm:w-64"
				/>
			</div>

			{filteredPosts.length === 0 ? (
				<div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
					No posts match your filters yet.
				</div>
			) : (
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
					{filteredPosts.map((post) => (
						<Link
							key={post.id}
							to={`/blog/${post.id}`}
							className="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
							<div className="flex items-center justify-between gap-3">
								<span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
									{post.topic}
								</span>
								<span className="text-xs text-slate-500">
									{formatDate(post.date)}
								</span>
							</div>

							<h2 className="text-lg font-semibold text-slate-900 group-hover:underline group-hover:underline-offset-4">
								{post.title}
							</h2>
							<p className="text-sm text-slate-600">
								{post.excerpt}
							</p>

							<div className="mt-auto text-sm font-semibold text-slate-900">
								Read post <span aria-hidden="true">→</span>
							</div>
						</Link>
					))}
				</div>
			)}
		</section>
	);
}
