import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import Header from "./Header";
import NavBar from "./NavBar";

function BlogPost() {
	const [post, setPost] = useState("");
	const { postId } = useParams<{ postId: string }>();

	useEffect(() => {
		const fetchPost = async () => {
			if (!postId) return;
			const postUrl = new URL(
				`posts/${postId}.md`,
				import.meta.env.BASE_URL,
			);
			const response = await fetch(postUrl);
			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
			const text = await response.text();
			console.log(text);
			setPost(text);
		};

		fetchPost();
	}, [postId]);

	return (
		<div className="">
			<Header />
			<NavBar />
			<a
				href="/blog"
				className="text-black uppercase no-underline font-bold text-xl inline-block relative"
			>
				<p className="inline-block transition-transform duration-100 ease-in hover:-translate-x-1">
					&larr;
				</p>{" "}
				Back to Blog
			</a>
			<ReactMarkdown>{post}</ReactMarkdown>
		</div>
	);
}

export default BlogPost;
