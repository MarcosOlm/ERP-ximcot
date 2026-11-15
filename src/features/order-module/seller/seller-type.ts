import type { z } from "zod";
import type { sellerCreateSchema, sellerUpdateSchema } from "./seller-schema";
export type SellerCreateForm = z.infer<typeof sellerCreateSchema>;
export type SellerUpdateForm = z.infer<typeof sellerUpdateSchema>;
export type SellerCreateRequest = {
	name: string;
	document: string;
	email: string | null;
	telephone: string | null;
};
export type SellerUpdateRequest = {
	id: string;
	name: string;
	document: string;
	email: string | null;
	telephone: string | null;
	isEnable: boolean;
};
export type SellerResponse = {
	id: string;
	name: string;
	document: string;
	email: string | null;
	telephone: string | null;
	isEnable: boolean;
};
export type Seller = SellerResponse & {};
export type SellerListResponse = {
	sellers: {
		id: string;
		name: string;
		document: string;
		email: string | null;
		telephone: string | null;
		isEnable: boolean;
	}[];
};
