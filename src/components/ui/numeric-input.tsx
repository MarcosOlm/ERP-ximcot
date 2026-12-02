import type { ComponentProps } from "react";
import { Input } from "#/components/ui/input";

type Props = Omit<
	ComponentProps<typeof Input>,
	"type" | "mask" | "onKeyDown" | "onPaste" | "pattern" | "step"
> & { decimal?: boolean };

export function NumericInput({
	decimal = false,
	min = 0,
	onChange,
	...props
}: Props) {
	const draftPattern = decimal ? /^\d*(?:[.,]\d{0,2})?$/ : /^\d*$/;

	return (
		<Input
			{...props}
			type={decimal ? "text" : "number"}
			inputMode={decimal ? "decimal" : "numeric"}
			min={decimal ? undefined : min}
			step={decimal ? undefined : 1}
			pattern={decimal ? "[0-9]+(?:[.,][0-9]{0,2})?|[.,][0-9]{1,2}" : undefined}
			onKeyDown={(event) => {
				if (
					event.ctrlKey ||
					event.metaKey ||
					event.altKey ||
					event.key.length !== 1
				)
					return;
				if (/^\d$/.test(event.key) || (decimal && /^[.,]$/.test(event.key)))
					return;
				event.preventDefault();
			}}
			onPaste={(event) => {
				const text = event.clipboardData.getData("text");
				if (!draftPattern.test(text)) event.preventDefault();
			}}
			onChange={(event) => {
				const input = event.currentTarget;
				if (!input.validity.badInput && draftPattern.test(input.value))
					onChange?.(event);
			}}
		/>
	);
}
