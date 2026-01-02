import Footer from "../components/Footer";
import { useEffect } from "react";

export default function Home() {
	useEffect(() => {
		document.title = "Home | Daniel Li";
	}, []);

	return (
		<div className="w-1/2 mx-auto">
			<div className="items-start mb-10">
				<h2 className="text-3xl self-start font-semibold">About Me</h2>
				<p className="text-gray-800 text-base mx-6 mt-2 mb-1.5">
					I&apos;m a software engineer and computer science student at
					the University of Pennsylvania. Previously, I&apos;ve worked
					as a machine learning research assistant at the University
					of Pennsylvania under Prof. Sheth and Prof. Bernardi. This
					upcoming summer, I&apos;ll be interning at Citadel
					Securities as a software engineering intern. Regardless of
					where I am, I&apos;m deeply interested in applying
					innovative technologies to solving complex, real-world
					problems.
				</p>
				<p className="text-gray-800 text-base mx-6 mt-1.5">
					In my free time, I like to play tennis, write poetry, create
					and solve{" "}
					<a
						href="https://www.cruciverbalize.com/"
						className="no-underline hover:underline hover:underline-offset-2">
						crossword puzzles
					</a>
					, and play{" "}
					<a
						href="https://www.chess.com/member/techbro123"
						className="no-underline hover:underline hover:underline-offset-2">
						chess
					</a>
					!
				</p>
			</div>
			<Footer />
		</div>
	);
}
