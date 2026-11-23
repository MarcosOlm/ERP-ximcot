import { Children, isValidElement, type ReactNode } from "react";
import { useReadOnly } from "#/components/read-only-scope";
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
} from "#/components/ui/combobox";

function optionText(node: ReactNode): string {
	if (typeof node === "string" || typeof node === "number") return String(node);
	if (Array.isArray(node)) return node.map(optionText).join("");
	return "";
}

type Props = {
	id?: string;
	value: string | number;
	onChange: (event: { target: { value: string } }) => void;
	children: ReactNode;
	required?: boolean;
	disabled?: boolean;
	className?: string;
};

/** A controlled, searchable replacement for the former native selects. */
export function SelectCombobox({
	id,
	value,
	onChange,
	children,
	required,
	disabled,
	className,
}: Props) {
	const readOnly = useReadOnly();
	const options = Children.toArray(children)
		.filter(
			(child) =>
				isValidElement<{ value: string | number; children: ReactNode }>(
					child,
				) && child.type === "option",
		)
		.map((child) => {
			const option = child as React.ReactElement<{
				value: string | number;
				children: ReactNode;
			}>;
			return {
				value: String(option.props.value),
				label: optionText(option.props.children),
			};
		});
	const selected = String(value) || null;
	return (
		<div className="relative w-full">
			<Combobox
				readOnly={readOnly}
				disabled={disabled}
				items={options
					.filter((option) => option.value !== "")
					.map((option) => option.value)}
				value={selected}
				itemToStringLabel={(option) =>
					options.find((item) => item.value === option)?.label ?? option
				}
				onValueChange={(option) =>
					!readOnly && onChange({ target: { value: option ?? "" } })
				}
			>
				<ComboboxInput
					id={id}
					className={`${className ?? ""} w-full`}
					showClear={!required}
					placeholder={
						options.find((option) => option.value === "")?.label ?? "Selecione"
					}
					disabled={disabled}
				/>
				<ComboboxContent>
					<ComboboxEmpty>Nenhum resultado</ComboboxEmpty>
					<ComboboxList>
						{(option: string) => (
							<ComboboxItem key={option} value={option}>
								{options.find((item) => item.value === option)?.label ?? option}
							</ComboboxItem>
						)}
					</ComboboxList>
				</ComboboxContent>
			</Combobox>
			{required && (
				<input
					aria-hidden="true"
					tabIndex={-1}
					className="absolute bottom-0 left-0 h-px w-px opacity-0"
					required
					value={String(value)}
					readOnly={readOnly}
					onChange={() => {}}
				/>
			)}
		</div>
	);
}
