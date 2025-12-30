import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const topics = ["All", "CS", "Misc"];

const posts = [
	{ id: "post-1", title: "My First Post", date: "2024-01-01", topic: "Misc" },
	{ id: "post-2", title: "Another Post", date: "2024-01-02", topic: "CS" },
];

export default function Blog() {
	const [selectedTopic, setSelectedTopic] = React.useState("All");
	const [filteredPosts, setFilteredPosts] = React.useState(posts);

	useEffect(() => {
		if (selectedTopic === "All") {
			setFilteredPosts(posts);
		} else {
			setFilteredPosts(
				posts.filter((post) => post.topic === selectedTopic),
			);
		}
	}, [selectedTopic]);

	return (
		<div className="w-1/2 mx-auto flex flex-col justify-center items-center">
			<h2>Blog</h2>
			<div className="mb-5">
				{topics.map((topic) => (
					<button
						key={topic}
						onClick={() => setSelectedTopic(topic)}
						className={`border-0 rounded px-1.5 py-1.5 mr-1.5 mb-1.5 text-base w-[60px] h-10 transition-all duration-200 ease-in-out ${
							topic === selectedTopic
								? "text-white bg-[#0e58a1] hover:bg-[#3d87d1]"
								: "text-black bg-[#d9d9d9] hover:bg-[#cccccc]"
						} cursor-pointer`}
					>
						{topic}
					</button>
				))}
			</div>
			<div>
				{filteredPosts.map((post) => (
					<div
						key={post.id}
						className="border border-black/10 rounded shadow-[2px_2px_rgba(0,0,0,0.1)] list-none mr-10 mb-4 no-underline p-2.5 overflow-hidden transition-[height] duration-300"
					>
						<Link
							to={`/blog/${post.id}`}
							className="text-[#0e58a1] no-underline inline-block relative"
						>
							{post.title}
						</Link>
						<p className="text-[#4a4a4a] text-sm mt-1.5 mb-0">
							{post.date} - {post.topic}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
