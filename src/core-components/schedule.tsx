import UserIcon from "../assets/icons/user.svg?react";
import Button from "../components/button";
import InputDate from "../components/input-date";
import Text from "../components/text";
import InputText from "../components/text-input";
import Time from "../components/time";

export default function Sidebar() {
	return (
		<aside className="flex flex-col p-20 bg-gray-700 rounded-xl max-w-124.5 w-full gap-1">
			<Text className="text-gray-100" variant="body-title-lg">
				Agende um atendimento
			</Text>
			<Text className="text-gray-300" variant="body-text-sm">
				Selecione data, horário e informe o nome do cliente para criar o
				agendamento
			</Text>
			<form className="pt-5">
				<div className="flex flex-col gap-2 w-full">
					<Text className="text-gray-200" variant="body-title-md">
						Data
					</Text>
					<InputDate />
				</div>

				<div className="pt-8">
					<Text className="text-gray-200" variant="body-title-md">
						Horários
					</Text>
					<div className="pt-2">
						<Text className="text-gray-200" variant={"body-text-sm"}>
							Morning
						</Text>
						<div className="flex gap-2 w-full pt-2">
							<Time name="morning">09:00</Time>
							<Time name="morning">10:00</Time>
							<Time name="morning">11:00</Time>
							<Time name="morning">12:00</Time>
						</div>
					</div>
					<div className="pt-2">
						<Text className="text-gray-200" variant={"body-text-sm"}>
							Afternoon
						</Text>
						<div className="flex gap-2 items-center content-start p-0 flex-row flex-wrap pt-2">
							<Time name="afternoon">13:00</Time>
							<Time name="afternoon">14:00</Time>
							<Time name="afternoon">15:00</Time>
							<Time name="afternoon">16:00</Time>
							<Time name="afternoon">17:00</Time>
							<Time name="afternoon">18:00</Time>
						</div>
					</div>
					<div className="pt-2">
						<Text className="text-gray-200 " variant={"body-text-sm"}>
							Night
						</Text>
						<div className="flex gap-2 pt-2">
							<Time name="night">19:00</Time>
							<Time name="night">20:00</Time>
							<Time name="night">21:00</Time>
						</div>
					</div>
				</div>
				<div className="pt-8 pb-6">
					<Text className="text-gray-200" variant="body-title-md">
						Cliente
					</Text>
					<InputText icon={UserIcon} placeholder="Helena Souza" />
				</div>
			</form>
			<Button>Agendar</Button>
		</aside>
	);
}
