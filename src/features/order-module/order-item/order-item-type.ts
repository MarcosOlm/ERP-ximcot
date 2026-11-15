import type { z } from "zod";
import type {
	orderItemCreateSchema,
	orderItemUpdateSchema,
} from "./order-item-schema";
export type OrderItemCreateForm = z.infer<typeof orderItemCreateSchema>;
export type OrderItemUpdateForm = z.infer<typeof orderItemUpdateSchema>;
export type OrderItemCreateRequest = {
	orderForeignId: string;
	sellingPrice: number;
	discount: number;
	quantity: number;
	productCode: string;
};
export type OrderItemUpdateRequest = {
	id: string;
	orderForeignId: string;
	sellingPrice: number;
	discount: number;
	quantity: number;
	productCode: string;
};
export type OrderItemResponse = {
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
};
export type OrderItem = OrderItemResponse & {};
