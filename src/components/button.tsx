import { cva, type VariantProps } from "class-variance-authority";
import Text from "./text";

export const buttonVariants = cva(
	`
    flex items-center justify-center cursor-pointer transition-colors 
  `,
	{
		variants: {
			variant: {
				none: "",
				primary:
					"bg-yellow border-2 border-transparent rounded-lg hover:border-yellow-light",
			},
			size: {
				none: "",
				md: "py-4.5 px-34.5 ",
			},
			disabled: {
				true: "pointer-events-none opacity-30",
			},
		},
		defaultVariants: {
			variant: "primary",
			disabled: false,
			size: "md",
		},
	},
);

export const buttonTextVariants = cva(``, {
	variants: {
		variant: {
			none: "",
			primary: "text-gray-900 uppercase",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});

interface ButtonProps
	extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
		VariantProps<typeof buttonVariants> {}

export default function Button({
	variant,
	size,
	disabled,
	className,
	children,
	...props
}: ButtonProps) {
	return (
		<button
			className={buttonVariants({
				variant,
				size,
				disabled,
				className,
			})}
			{...props}
		>
			<Text variant="body-title-sm" className={buttonTextVariants({ variant })}>
				{children}
			</Text>
		</button>
	);
}
