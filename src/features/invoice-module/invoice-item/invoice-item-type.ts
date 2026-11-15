import type { z } from "zod";
import type {
	invoiceItemCreateSchema,
	invoiceItemUpdateSchema,
} from "./invoice-item-schema";
export type InvoiceItemCreateForm = z.infer<typeof invoiceItemCreateSchema>;
export type InvoiceItemUpdateForm = z.infer<typeof invoiceItemUpdateSchema>;
export type InvoiceItemCreateRequest = {
	invoiceForeignId: string;
	quantity: number;
	unitPrice: number;
	icms: number;
	ipi: number;
	depositForeignId: string;
	productForeignId: string;
};
export type InvoiceItemUpdateRequest = {
	id: string;
	invoiceForeignId: string;
	quantity: number;
	unitPrice: number;
	icms: number;
	ipi: number;
	depositForeignId: string;
	productForeignId: string;
};
export type InvoiceItemResponse = {
	id: string;
	invoiceForeignId: string;
	quantity: number;
	unitPrice: number;
	icms: number;
	ipi: number;
	deposit: {
		id: string;
		name: string;
	};
	product: {
		id: string;
		code: string;
		description: string;
		manufactorCode: string;
		brand: string | null;
		observation: string | null;
		ncm: string;
		isEnable: boolean;

		manufactor: {
			id: string;
			name: string;
			document: string;
			email: string | null;
			telephone: string | null;
		};
		tax: {
			id: string;
			aliquotaIcms: number;
			aliquotaIpi: number;
			productOrigin: string;
			taxConfiguration: string;
		};
		productType: {
			id: string;
			type: string;
			isSalable: boolean;
		};
	};
};
export type InvoiceItem = InvoiceItemResponse & {
	depositForeignId: string;
	productForeignId: string;
};
