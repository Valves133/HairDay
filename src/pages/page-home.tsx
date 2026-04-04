import Logo from "../components/logo";
import Appointment from "../core-components/appointment";
import Schedule from "../core-components/schedule";

export default function PageHome() {
	return (
		<main className="relative p-3 flex gap-3 flex-col md:flex-row max-w-360 mx-auto">
			<Logo />
			<Schedule />
			<Appointment />
		</main>
	);
}
