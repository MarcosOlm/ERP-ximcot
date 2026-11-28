export type InputMask = "document" | "telephone" | "cnpj" | "cnpjRoot";

export function maskDigits(value: string, mask: InputMask) {
	let digits = value.replace(/\D/g, "");
	if (
		mask === "telephone" &&
		digits.startsWith("55") &&
		(value.trimStart().startsWith("+55") || digits.length === 13)
	) {
		digits = digits.slice(2);
	}
	return digits.slice(
		0,
		mask === "telephone" ? 11 : mask === "cnpjRoot" ? 8 : 14,
	);
}

export function formatInput(value: string, mask: InputMask) {
	const digits = maskDigits(value, mask);
	const template =
		mask === "telephone"
			? digits.length > 10
				? "(##) #####-####"
				: "(##) ####-####"
			: mask === "cnpjRoot"
				? "##.###.###"
				: mask === "cnpj" || digits.length > 11
					? "##.###.###/####-##"
					: "###.###.###-##";
	let formatted = "";
	let index = 0;
	for (const character of template) {
		if (index >= digits.length) break;
		formatted += character === "#" ? digits[index++] : character;
	}
	return formatted;
}

export function maskEdit(
	previous: string,
	next: string,
	cursor: number,
	inputType: string,
	mask: InputMask,
) {
	let digitsBeforeCursor = next.slice(0, cursor).replace(/\D/g, "").length;
	const previousDigits = maskDigits(previous, mask);
	let digits = maskDigits(next, mask);
	// Deleting a separator should remove the adjacent digit, instead of restoring the separator.
	if (inputType.startsWith("delete") && previousDigits === digits) {
		const index =
			inputType === "deleteContentBackward"
				? digitsBeforeCursor - 1
				: digitsBeforeCursor;
		if (index >= 0) {
			digits = digits.slice(0, index) + digits.slice(index + 1);
			if (inputType === "deleteContentBackward") digitsBeforeCursor--;
		}
	}
	const value = formatInput(digits, mask);
	let position = 0;
	let count = 0;
	while (position < value.length && count < digitsBeforeCursor) {
		if (/\d/.test(value[position])) count++;
		position++;
	}
	return { value, cursor: position };
}

export const maskPatterns: Record<InputMask, string> = {
	document:
		"(?:[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2}|[0-9]{2}\\.[0-9]{3}\\.[0-9]{3}/[0-9]{4}-[0-9]{2})",
	telephone: "\\([0-9]{2}\\) [0-9]{4,5}-[0-9]{4}",
	cnpj: "[0-9]{2}\\.[0-9]{3}\\.[0-9]{3}/[0-9]{4}-[0-9]{2}",
	cnpjRoot: "[0-9]{2}\\.[0-9]{3}\\.[0-9]{3}",
};
