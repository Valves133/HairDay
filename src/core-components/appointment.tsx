import CloudIcon from "../assets/icons/cloud.svg?react";
import NightIcon from "../assets/icons/moon.svg?react";
import SunIcon from "../assets/icons/sun.svg?react";
import TrashIcon from "../assets/icons/trash.svg?react";
import ButtonIcon from "../components/button-icon";
import Icon from "../components/icon";
import InputDate from "../components/input-date";
import Text from "../components/text";

export default function Appointment() {
	return (
		<div className="w-full py-20">
			<div className="mx-auto flex flex-col gap-8 max-w-170.5">
				<header className="flex  gap-6">
					<div className="flex flex-3 flex-col gap-1">
						<h2 className="font-sans text-2xl/8 font-bold text-gray-100">
							Sua agenda
						</h2>
						<span className="font-sans text-sm/5 font-normal text-gray-300">
							Consulte os seus cortes de cabelo agendados por dia
						</span>
					</div>
					<InputDate />
				</header>

				<main>
					<div>
						<div className="flex items-center gap-6 border border-gray-600 p-3 rounded-t-2xl">
							<Icon svg={SunIcon} className="fill-yellow w-5 h-5" />
							<Text className="flex-3 text-gray-300"> Morning</Text>
							<Text className="text-gray-400">09h-12h</Text>
						</div>
						<div className="flex items-center gap-6 border border-t-0 border-gray-600 p-6 rounded-b-2xl">
							<Text variant={"body-title-sm"} className="text-gray-200">
								11:00
							</Text>
							<Text className="flex-3 text-gray-300">
								{" "}
								Nenhum agendamento para este período
							</Text>
							<ButtonIcon icon={TrashIcon} />
						</div>
						<div className="pt-3">
							<div className="flex items-center gap-6 border border-gray-600 p-3 rounded-t-2xl">
								<Icon svg={CloudIcon} className="fill-yellow w-5 h-5" />
								<Text className="flex-3 text-gray-300"> Afternoon</Text>
								<Text className="text-gray-400">13h-18h</Text>
							</div>
							<div className="flex items-center gap-6 border border-t-0 border-gray-600 p-6 rounded-b-2xl">
								<Text variant={"body-title-sm"} className="text-gray-200">
									14:00
								</Text>
								<Text className="flex-3 text-gray-300">
									Nenhum agendamento para este período
								</Text>
								<ButtonIcon icon={TrashIcon} />
							</div>
						</div>
						<div className="pt-3">
							<div className="flex items-center gap-6 border border-gray-600 p-3 rounded-t-2xl">
								<Icon svg={NightIcon} className="fill-yellow w-5 h-5" />
								<Text className="flex-3 text-gray-300"> Night</Text>
								<Text className="text-gray-400">19h-21h</Text>
							</div>
							<div className="flex items-center gap-6 border border-t-0 border-gray-600 p-6 rounded-b-2xl">
								<Text variant={"body-title-sm"} className="text-gray-200">
									21:00
								</Text>
								<Text className="flex-3 text-gray-300">
									{" "}
									Nenhum agendamento para este período
								</Text>
								<ButtonIcon icon={TrashIcon} />
							</div>
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}
