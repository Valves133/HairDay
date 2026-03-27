import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

export const textVariants = cva(
	`
    text-gray-200 font-sans
  `,
	{
		variants: {
			variant: {
				"body-title-lg": "text-[32px] leading-6 font-bold",
				"body-title-md": "text-[16px] leading-6 font-bold",
				"body-title-sm": "text-[14px] leading-5 font-bold",
				"body-text-md": "text-[16px] leading-6 font-normal",
				"body-text-sm": "text-[14px] leading-5 font-normal",
			},
		},
		defaultVariants: {
			variant: "body-text-md",
		},
	},
);

interface TextProps extends VariantProps<typeof textVariants> {
	as?: keyof React.JSX.IntrinsicElements;
	className?: string;
	children?: React.ReactNode;
}

export default function Text({
	as = "span",
	variant,
	children,
	className,
	...props
}: TextProps) {
	return React.createElement(
		as,
		{
			className: textVariants({ variant, className }),
			...props,
		},
		children,
	);
}
