import { Switch as SwitchPrimitive } from "@base-ui/react";
import { cn } from "cn";

export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			className={cn(
				"relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-input transition-colors data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
				className,
			)}
			{...props}
		>
			<SwitchPrimitive.Thumb className="block size-4 rounded-full bg-background shadow-xs transition-transform data-checked:translate-x-4 translate-x-0.5" />
		</SwitchPrimitive.Root>
	);
}
