import { BrowserRouter, Route, Routes } from "react-router";
import PageHome from "./pages/page-home";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route index element={<PageHome />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
