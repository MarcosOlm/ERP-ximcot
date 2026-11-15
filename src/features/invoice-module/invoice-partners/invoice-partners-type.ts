import type { z } from "zod";
import type {
	invoicePartnersCreateSchema,
	invoicePartnersUpdateSchema,
} from "./invoice-partners-schema";
export type InvoicePartnersCreateForm = z.infer<
	typeof invoicePartnersCreateSchema
>;
export type InvoicePartnersUpdateForm = z.infer<
	typeof invoicePartnersUpdateSchema
>;
export type InvoicePartnersCreateRequest = {
	inoviceForeignId: string;
	partnerForeignId: string;
};
export type InvoicePartnersUpdateRequest = {
	id: string;
	inoviceForeignId: string;
	partnerForeignId: string;
};
export type InvoicePartnersResponse = {
	id: string;
	invoiceForeignId: string;
	partner: {
		id: string;
		name: string;
		companyName: string;
		document: string;
		email: string | null;
		telephone: string | null;
		cepCode: string;
		street: string;
		homeNumber: string;
		state: string;
		city: string;
		neighborhood: string;
		addressComplementInfo: string | null;
		additionalAddressInfo: string | null;
		isEnable: boolean;
	};
};
export type InvoicePartners = InvoicePartnersResponse & {
	partnerForeignId: string;
};
