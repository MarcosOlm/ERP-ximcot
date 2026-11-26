import type { InvoiceResponse } from "#/features/invoice-module/invoice/invoice-type";

export type ProductMovement = Pick<
	InvoiceResponse,
	"id" | "invoiceNumber" | "operation" | "emitter" | "addressee"
> & {
	invoiceItems: Pick<
		InvoiceResponse["invoiceItems"][number],
		"id" | "quantity" | "unitPrice" | "deposit"
	> & { product: { id: string } };
};

export function productHistory(
	movements: ProductMovement[],
	productId: string,
) {
	const items = movements.filter(
		(movement) => movement.invoiceItems.product.id === productId,
	);
	let inputs = 0;
	let outputs = 0;
	for (const movement of items) {
		if (movement.operation.isInput) inputs += movement.invoiceItems.quantity;
		else outputs += movement.invoiceItems.quantity;
	}
	return { items, inputs, outputs, balance: inputs - outputs };
}
