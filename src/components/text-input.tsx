import { cva, cx, type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import { textVariants } from "./text";

export const inputTextVariants = cva(
	`
  flex items-center w-full  bg-transparent outline-none
  text-gray-200 group
  `,
);

export const inputTextIconVariants = cva("", {
	variants: {
		variant: {
			primary: "fill-yellow",
		},
		size: {
			md: "w-4 1-4",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "md",
	},
});

interface InputTextProps extends VariantProps<typeof inputTextVariants> {
	className?: string;
	icon: React.ComponentProps<typeof Icon>["svg"];
	placeholder?: string;
	type?: string;
}

export default function InputText({
	className,
	icon,
	placeholder,
	type,
	...props
}: InputTextProps) {
	return (
		<label className="has-[:focus]:border-yellow-dark transition-colors p-3 rounded-xl border border-gray-500 flex items-center justify-center gap-2">
			<Icon svg={icon} className={inputTextIconVariants()} />
			<input
				className={cx(inputTextVariants(), icon, textVariants, className)}
				placeholder={placeholder}
				type={type}
				{...props}
			/>
		</label>
	);
}
