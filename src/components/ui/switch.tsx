import { Switch as SwitchPrimitive } from "@base-ui/react";
import { cn } from "cn";
import { useReadOnly } from "#/components/read-only-scope";

export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
	const readOnly = useReadOnly();
	return (
		<SwitchPrimitive.Root
			data-slot="switch"
			className={cn(
				"relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-input transition-colors data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50",
				className,
			)}
			{...props}
			disabled={readOnly || props.disabled}
		>
			<SwitchPrimitive.Thumb className="block size-4 rounded-full bg-background shadow-xs transition-transform data-checked:translate-x-4 translate-x-0.5" />
		</SwitchPrimitive.Root>
	);
}
