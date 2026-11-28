import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";
import { useReadOnly } from "#/components/read-only-scope";
import {
	formatInput,
	type InputMask,
	maskEdit,
	maskPatterns,
} from "#/lib/input-mask";

function Input({
	className,
	type,
	mask,
	onChange,
	value,
	...props
}: React.ComponentProps<"input"> & { mask?: InputMask }) {
	const readOnly = useReadOnly();
	return (
		<InputPrimitive
			type={type}
			data-slot="input"
			className={cn(
				"h-8 w-full min-w-0 rounded border border-input bg-transparent px-2.5 py-1 text-xs transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 md:text-xs dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
				className,
			)}
			{...props}
			value={mask && value != null ? formatInput(String(value), mask) : value}
			inputMode={mask ? "numeric" : props.inputMode}
			pattern={mask ? maskPatterns[mask] : props.pattern}
			title={
				mask
					? {
							document: "Informe um CPF com 11 dígitos ou CNPJ com 14 dígitos",
							telephone: "Informe DDD e telefone com 10 ou 11 dígitos",
							cnpj: "Informe um CNPJ com 14 dígitos",
							cnpjRoot: "Informe a raiz do CNPJ com 8 dígitos",
						}[mask]
					: props.title
			}
			onChange={(event) => {
				if (mask) {
					const input = event.currentTarget;
					const edit = maskEdit(
						formatInput(String(value ?? ""), mask),
						input.value,
						input.selectionStart ?? input.value.length,
						(event.nativeEvent as InputEvent).inputType ?? "",
						mask,
					);
					input.value = edit.value;
					requestAnimationFrame(() => {
						if (document.activeElement === input)
							input.setSelectionRange(edit.cursor, edit.cursor);
					});
				}
				onChange?.(event);
			}}
			readOnly={readOnly || props.readOnly}
			disabled={
				props.disabled ||
				(readOnly &&
					(type === "checkbox" || type === "radio" || type === "file"))
			}
		/>
	);
}

export { Input };
