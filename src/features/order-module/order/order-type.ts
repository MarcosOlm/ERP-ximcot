import type { z } from "zod";
import type { orderCreateSchema, orderUpdateSchema } from "./order-schema";
export type OrderCreateForm = z.infer<typeof orderCreateSchema>;
export type OrderUpdateForm = z.infer<typeof orderUpdateSchema>;
export type OrderCreateRequest = {
	depositForeignId: string;
	sellerForeignId: string;
	clientForeignId: string;
	operationForeignId: string;
};
export type OrderUpdateRequest = {
	depositForeignId: string;
	id: string;
	invoiceForeignId: string | null;
	sellerForeignId: string;
	clientForeignId: string;
	operationForeignId: string;
};
export type OrderResponse = {
	deposit?: { id: string; name: string };
	id: string;
	branchForeignId?: string;
	orderNumber: number;
	invoiceForeignId: string | null;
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
	orderItems: {
		id: string;
		orderForeignId: string;
		sellingPrice: number;
		discount: number;
		quantity: number;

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
};
export type Order = OrderResponse & {
	depositForeignId: string;
	branchForeignId: string;
	sellerForeignId: string;
	clientForeignId: string;
	operationForeignId: string;
};
export type OrderListResponse = {
	orders: {
		id: string;
		orderNumber: number;
		invoiceForeignId: string | null;
		seller: {
			id: string;
			name: string;
			telephone: string | null;
		};
		operation: {
			id: string;
			name: string;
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
		orderItems: {
			id: string;
			orderForeignId: string;
			sellingPrice: number;
			discount: number;
			quantity: number;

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
	}[];
};
