import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faFile } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import me from "../assets/me.png";

export default function Header() {
	return (
		<div className="mt-20 flex flex-col items-center justify-center font-poppins">
			<img
				src={me}
				alt="Daniel Li"
				className="mb-5 w-48 h-48 rounded-full"
			/>
			<h1 className="text-left text-5xl text-gray-800">
				Hi! I'm Daniel!
			</h1>
			<p className="text-base mx-auto mt-1.5 mb-3 text-gray-800">
				Student, engineer, and maker.
			</p>
			<div className="mb-2.5 flex items-center gap-1">
				<a href="mailto:dli2004@seas.upenn.edu">
					<FontAwesomeIcon
						icon={faEnvelope}
						className="text-2xl text-[#696969] hover:text-[#969696]"
					/>
				</a>
				<a
					href="https://www.linkedin.com/in/lidanielm/"
					className="inline-block">
					<FontAwesomeIcon
						icon={faLinkedin}
						className="text-2xl text-[#696969] hover:text-[#969696] w-6 h-6"
					/>
				</a>
				<a href="https://github.com/lidanielm" className="inline-block">
					<FontAwesomeIcon
						icon={faGithub}
						className="text-2xl text-[#696969] hover:text-[#969696] w-6 h-6"
					/>
				</a>
				<a
					href="https://www.linkedin.com/in/lidanielm/"
					className="inline-block">
					<FontAwesomeIcon
						icon={faFile}
						className="text-2xl text-[#696969] hover:text-[#969696] w-6 h-6"
					/>
				</a>
			</div>
		</div>
	);
}
