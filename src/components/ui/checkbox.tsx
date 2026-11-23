import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { Check, Minus } from "lucide-react";
import { useReadOnly } from "#/components/read-only-scope";

export function Checkbox({
	className,
	...props
}: CheckboxPrimitive.Root.Props) {
	const readOnly = useReadOnly();
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				"group/checkbox flex size-4 shrink-0 items-center justify-center rounded border border-input bg-background text-primary-foreground outline-none transition-colors data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:opacity-50",
				className,
			)}
			{...props}
			disabled={readOnly || props.disabled}
		>
			<CheckboxPrimitive.Indicator className="flex items-center justify-center">
				<Check className="size-3.5 group-data-indeterminate/checkbox:hidden" />
				<Minus className="hidden size-3.5 group-data-indeterminate/checkbox:block" />
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>
	);
}
