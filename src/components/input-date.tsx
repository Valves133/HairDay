import { cva, cx, type VariantProps } from "class-variance-authority";
import { useRef, useState } from "react";
import CalendarIcon from "../assets/icons/calendar.svg?react";
import CaretDownIcon from "../assets/icons/down.svg?react";
import Icon from "./icon";
import { textVariants } from "./text";

export const inputDateVariants = cva(
	`flex items-center justify-between gap-2 transition group`,
	{
		variants: {
			size: {
				md: "font-text-md",
			},
			disabled: {
				true: "pointer-events-none",
			},
		},
		defaultVariants: {
			size: "md",
			disabled: false,
		},
	},
);

interface inputDateProps
	extends VariantProps<typeof inputDateVariants>,
		Omit<React.ComponentProps<"input">, "size" | "disabled"> {
	value?: string;
}

export default function InputDate({
	size,
	disabled,
	className,
	...props
}: inputDateProps) {
	const inputRef = useRef<HTMLInputElement>(null);

	const [date, setDate] = useState<string>();

	const openCalendar = () => {
		const input = inputRef.current;
		if (!input) return;

		// Sempre garante foco (melhor UX + alguns browsers precisam)
		input.focus();

		// showPicker é a forma moderna e correta
		if ("showPicker" in input) {
			try {
				// input.showPicker?.();
				(
					input as HTMLInputElement & { showPicker?: () => void }
				).showPicker?.();
				return;
			} catch {
				// alguns browsers podem lançar erro mesmo existindo
			}
		}

		// fallback realista → apenas foco
		// (click() não é confiável para input date)
	};
	return (
		<button
			className={cx(
				textVariants(),
				inputDateVariants({ size, disabled }),
				"cursor-pointer flex-1 focus-within:border-yellow-dark transition-colors p-3 rounded-lg border border-gray-500 flex items-center justify-between gap-2",
			)}
			type="button"
			onClick={openCalendar}
		>
			<div className="flex items-center justify-center gap-2">
				<Icon svg={CalendarIcon} className="size-4 fill-yellow" />
				<input
					className={cx(
						inputDateVariants({ size, disabled }),
						textVariants(),
						className,
						"cursor-pointer w-full outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden font-sans text-base/6 font-normal text-gray-200 max-w-24",
					)}
					onChange={(event) => setDate(event?.target.value)}
					{...props}
					type="date"
					required
					ref={inputRef}
				/>
			</div>
			<Icon svg={CaretDownIcon} className="ml-auto size-3 fill-gray-300" />
		</button>
	);
}
