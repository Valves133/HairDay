import UserIcon from "../assets/icons/cloud.svg?react";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Text from "../components/text";
import InputText from "../components/text-input";
import Time from "../components/time";

export default function PageHome() {
	return (
		<div className="flex flex-col p-2 gap-1 items-center justify-center ">
			<div className="flex flex-col p-2 gap-1 items-center justify-center ">
				<Text variant="body-title-lg">Home Page</Text>
				<Text variant="body-title-md">Home Page</Text>
				<Text variant="body-title-sm">Home Page</Text>
				<Text variant="body-text-md">Home Page</Text>
				<Text variant="body-text-sm">Home Page</Text>
			</div>

			<div>
				<Button>Agendar</Button>
			</div>

			<div>
				<InputText icon={UserIcon} placeholder="Digite algo..." />
			</div>

			<div>
				<ButtonIcon icon={UserIcon} variant="primary" size="sm" />
			</div>

			<div>
				<Time name="time" value="9:00">
					9:00
				</Time>
				<Time name="time" value="10:00" disabled>
					10:00
				</Time>
			</div>
		</div>
	);
}
