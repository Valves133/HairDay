import { cva, type VariantProps } from "class-variance-authority";

export const timeVariants = cva(
	`
  w-fit py-2 px-5 rounded-lg border 
  transition-colors cursor-pointer 
  font-sans text-base/6 font-normal group
  `,
	{
		variants: {
			variant: {
				primary:
					"bg-gray-600 hover:bg-gray-500 text-gray-200 border-gray-500 has-checked:border-yellow  has-checked:text-yellow",
			},
			disabled: {
				true: "pointer-events-none opacity-50 bg-transparent text-gray-500 border-gray-600  hover:bg-transparent",
			},
		},
		defaultVariants: {
			variant: "primary",
			disabled: false,
		},
	},
);

export const timeTextVariants = cva(`transition-colors`, {
	variants: {
		variant: {
			primary: "hidden",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});
interface TimeProps
	extends VariantProps<typeof timeVariants>,
		Omit<React.ComponentProps<"label">, "disabled"> {
	value?: string;
	type?: string;
	name?: string;
}

export default function Time({
	children,
	variant,
	disabled,
	type,
	name,
	value,
	...props
}: TimeProps) {
	return (
		<label className={timeVariants({ variant, disabled })} {...props}>
			{children}
			<input
				type={type || "radio"}
				className={timeTextVariants({ variant })}
				name={name}
				value={value}
			/>
		</label>
	);
}
