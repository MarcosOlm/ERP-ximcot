import type { z } from "zod";
import type {
	partnerTypeCreateSchema,
	partnerTypeUpdateSchema,
} from "./partner-type-schema";
export type PartnerTypeCreateForm = z.infer<typeof partnerTypeCreateSchema>;
export type PartnerTypeUpdateForm = z.infer<typeof partnerTypeUpdateSchema>;
export type PartnerTypeCreateRequest = {
	name: string;
};
export type PartnerTypeUpdateRequest = {
	id: string;
	name: string;
};
export type PartnerTypeResponse = {
	id: string;
	name: string;
};
export type PartnerType = PartnerTypeResponse & {};
export type PartnerTypeListResponse = {
	partnerTypes: {
		id: string;
		name: string;
	}[];
};
