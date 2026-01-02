import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

function BlogPost() {
	const [post, setPost] = useState<string>("");
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const { postId } = useParams<{ postId: string }>();

	const getPostUrl = (id: string) => {
		const base = import.meta.env.BASE_URL ?? "/";
		const normalizedBase = base.endsWith("/") ? base : `${base}/`;
		return `${normalizedBase}posts/${id}.md`;
	};

	useEffect(() => {
		const fetchPost = async () => {
			if (!postId) {
				setError("Missing post id.");
				setIsLoading(false);
				return;
			}

			try {
				setIsLoading(true);
				setError(null);

				const response = await fetch(getPostUrl(postId));
				if (!response.ok) {
					throw new Error(
						response.status === 404
							? "Post not found."
							: `Failed to load post (${response.status}).`
					);
				}

				const text = await response.text();
				setPost(text);
			} catch (e) {
				setPost("");
				setError(
					e instanceof Error ? e.message : "Failed to load post."
				);
			} finally {
				setIsLoading(false);
			}
		};

		fetchPost();
	}, [postId]);

	return (
		<section className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
			<Link
				to="/blog"
				className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900">
				<span aria-hidden="true">←</span> Back to Blog
			</Link>

			{isLoading ? (
				<div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
					Loading post…
				</div>
			) : error ? (
				<div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
					<p className="font-semibold text-slate-900">
						Couldn’t load this post.
					</p>
					<p className="mt-1">{error}</p>
				</div>
			) : (
				<article className="text-slate-900">
					<ReactMarkdown
						components={{
							h1: ({ children, ...props }) => (
								<h1
									className="mb-4 text-3xl font-bold tracking-tight"
									{...props}>
									{children}
								</h1>
							),
							h2: ({ children, ...props }) => (
								<h2
									className="mt-10 text-2xl font-bold tracking-tight"
									{...props}>
									{children}
								</h2>
							),
							h3: ({ children, ...props }) => (
								<h3
									className="mt-8 text-xl font-semibold tracking-tight"
									{...props}>
									{children}
								</h3>
							),
							p: ({ children, ...props }) => (
								<p
									className="mt-4 leading-7 text-slate-800"
									{...props}>
									{children}
								</p>
							),
							a: ({ children, href, ...props }) => (
								<a
									href={href}
									target="_blank"
									rel="noreferrer"
									className="font-medium text-slate-900 underline underline-offset-4 transition hover:text-slate-700"
									{...props}>
									{children}
								</a>
							),
							ul: ({ children, ...props }) => (
								<ul
									className="mt-4 list-disc space-y-2 pl-5 text-slate-800"
									{...props}>
									{children}
								</ul>
							),
							ol: ({ children, ...props }) => (
								<ol
									className="mt-4 list-decimal space-y-2 pl-5 text-slate-800"
									{...props}>
									{children}
								</ol>
							),
							li: ({ children, ...props }) => (
								<li className="leading-7" {...props}>
									{children}
								</li>
							),
							blockquote: ({ children, ...props }) => (
								<blockquote
									className="mt-6 border-l-2 border-slate-200 pl-4 italic text-slate-700"
									{...props}>
									{children}
								</blockquote>
							),
							code: ({ children, className, ...props }) => (
								<code
									className={`rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 ${
										className ?? ""
									}`}
									{...props}>
									{children}
								</code>
							),
							pre: ({ children, ...props }) => (
								<pre
									className="mt-6 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm text-slate-100"
									{...props}>
									{children}
								</pre>
							),
						}}>
						{post}
					</ReactMarkdown>
				</article>
			)}
		</section>
	);
}

export default BlogPost;
