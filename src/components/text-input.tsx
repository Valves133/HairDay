import { cva, cx, type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import { textVariants } from "./text";

export const inputTextVariants = cva(
	`
  flex items-center w-full  bg-transparent outline-none
  text-gray-200 group
  `,
	{
		variants: {
			size: {
				md: "",
			},
		},
		defaultVariants: {
			size: "md",
		},
	},
);

export const inputTextIconVariants = cva("", {
	variants: {
		variant: {
			primary: "fill-yellow",
		},
		size: {
			md: "w-4 h-4",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "md",
	},
});

interface InputTextProps
	extends VariantProps<typeof inputTextVariants>,
		Omit<React.ComponentProps<"input">, "size" | "background"> {
	icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function InputText({
	className,
	children,
	icon,
	size,
	...props
}: InputTextProps) {
	return (
		<label className="has-[:focus]:border-yellow-dark transition-colors p-3 rounded-xl border border-gray-500 flex items-center justify-center gap-2">
			<Icon svg={icon} className={inputTextIconVariants({ size })} />
			<input
				className={cx(
					inputTextVariants({ size }),
					icon,
					textVariants,
					className,
				)}
				{...props}
			/>
		</label>
	);
}
