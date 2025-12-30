import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Portfolio from "./pages/Portfolio";
import BlogPost from "./components/BlogPost";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Experience from "./pages/Experience";

export default function App() {
	return (
		<>
			<Router>
				<Header />
				<NavBar />
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/blog" element={<Blog />} />
					<Route path="/blog/:postId" element={<BlogPost />} />
					<Route path="/portfolio" element={<Portfolio />} />
					<Route path="/experience" element={<Experience />} />
				</Routes>
			</Router>
		</>
	);
}
