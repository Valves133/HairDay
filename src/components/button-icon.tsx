import { cva, type VariantProps } from "class-variance-authority";
import Icon from "./icon";

export const buttonVariants = cva(
	`
     	"inline-flex items-center justify-center transition cursor-pointer group",
  `,
	{
		variants: {
			variant: {
				none: "",
				primary: "fill-yellow ",
			},
			size: {
				sm: "w-8 h-8 rounded",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "sm",
		},
	},
);

export const buttonIconVariants = cva("transition-colors", {
	variants: {
		variant: {
			none: "",
			primary: "fill-yellow hover:fill-yellow-dark",
		},
		size: {
			sm: "size-full",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "sm",
	},
});

interface ButtonIconProps
	extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
		VariantProps<typeof buttonVariants> {
	icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function ButtonIcon({
	variant,
	icon,
	size,
	className,
	...props
}: ButtonIconProps) {
	return (
		<button className={buttonVariants({ variant, className, size })} {...props}>
			{icon && (
				<Icon svg={icon} className={buttonIconVariants({ variant, size })} />
			)}
		</button>
	);
}
