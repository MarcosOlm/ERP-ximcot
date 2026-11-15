import type { z } from "zod";
import type {
	invoiceCreateSchema,
	invoiceUpdateSchema,
} from "./invoice-schema";
export type InvoiceCreateForm = z.infer<typeof invoiceCreateSchema>;
export type InvoiceUpdateForm = z.infer<typeof invoiceUpdateSchema>;
export type InvoiceCreateRequest = {
	invoiceNumber: number;
	freight_type: string;
	operationForeignId: string;
	partnerForeignId: string;
	transporterForeignId: string;
	branchForeignId: string;
	orderForeignId: string | null;
	paymentForeignId: string | null;
};
export type InvoiceUpdateRequest = {
	id: string;
	invoiceNumber: number;
	freight_type: string;
	operationForeignId: string;
	partnerForeignId: string;
	transporterForeignId: string;
	branchForeignId: string;
	orderForeignId: string | null;
	paymentForeignId: string | null;
};
export type InvoiceResponse = {
	id: string;
	branchForeignId?: string;
	invoiceNumber: number;
	freight_type: string;
	operation: {
		id: string;
		name: string;
	};
	manufactor: {
		id: string;
		name: string;
		document: string;
		email: string | null;
		telephone: string | null;
	};
	transporter: {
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
	};
	invoiceItems: {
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
	}[];
	order: {
		id: string;
		orderNumber: number;
		operation: {
			id: string;
			name: string;
		};
		seller: {
			id: string;
			name: string;
			telephone: string | null;
		};
		client: {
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
		};
	} | null;
	payment: {
		id: string;
		instant: string;
		totalValue: number;
		cashierSessionForeignId: string | null;

		paymentItems: {
			id: string;
			paymentDate: string;
			installmentPrice: number;
			isPaid: string;
		}[];
	} | null;
};
export type Invoice = InvoiceResponse & {
	operationForeignId: string;
	partnerForeignId: string;
	transporterForeignId: string;
	branchForeignId: string;
	orderForeignId: string | null;
	paymentForeignId: string | null;
};
export type InvoiceListResponse = {
	invoices: {
		id: string;
		invoiceNumber: number;
		freight_type: string;
		operation: {
			id: string;
			name: string;
		};
		manufactor: {
			id: string;
			name: string;
			document: string;
			email: string | null;
			telephone: string | null;
		};
		transporter: {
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
		};
		invoiceItems: {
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
		}[];
		order: {
			id: string;
			orderNumber: number;
			operation: {
				id: string;
				name: string;
			};
			seller: {
				id: string;
				name: string;
				telephone: string | null;
			};
			client: {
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
			};
		} | null;
		payment: {
			id: string;
			instant: string;
			totalValue: number;
			cashierSessionForeignId: string | null;

			paymentItems: {
				id: string;
				paymentDate: string;
				installmentPrice: number;
				isPaid: string;
			}[];
		} | null;
	}[];
};
