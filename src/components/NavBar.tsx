import { NavLink } from "react-router-dom";

export default function NavBar() {
	return (
		<nav>
			<ul className="flex flex-row justify-center items-center mx-auto p-0 list-none w-[600px]">
				<li>
					<NavLink
						to={"/"}
						className={({ isActive }) =>
							`text-black uppercase no-underline inline-block py-4 px-5 relative ${
								isActive ? "font-bold" : ""
							} after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 after:ease-in-out hover:after:w-full hover:after:left-0`
						}>
						About
					</NavLink>
				</li>
				<li>
					<NavLink
						to={"/portfolio"}
						className={({ isActive }) =>
							`text-black uppercase no-underline inline-block py-4 px-5 relative ${
								isActive ? "font-bold" : ""
							} after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 after:ease-in-out hover:after:w-full hover:after:left-0`
						}>
						Portfolio
					</NavLink>
				</li>
				<li>
					<NavLink
						to={"/experience"}
						className={({ isActive }) =>
							`text-black uppercase no-underline inline-block py-4 px-5 relative ${
								isActive ? "font-bold" : ""
							} after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 after:ease-in-out hover:after:w-full hover:after:left-0`
						}>
						Experience
					</NavLink>
				</li>
				<li>
					<NavLink
						to={"/blog"}
						className={({ isActive }) =>
							`text-black uppercase no-underline inline-block py-4 px-5 relative ${
								isActive ? "font-bold" : ""
							} after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 after:ease-in-out hover:after:w-full hover:after:left-0`
						}>
						Blog
					</NavLink>
				</li>
			</ul>
		</nav>
	);
}
