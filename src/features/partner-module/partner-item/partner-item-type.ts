import type { z } from "zod";
import type {
	partnerItemCreateSchema,
	partnerItemUpdateSchema,
} from "./partner-item-schema";
export type PartnerItemCreateForm = z.infer<typeof partnerItemCreateSchema>;
export type PartnerItemUpdateForm = z.infer<typeof partnerItemUpdateSchema>;
export type PartnerItemCreateRequest = {
	partnerForeignId: string;
	partnerTypeForeignId: string;
};
export type PartnerItemUpdateRequest = {
	id: string;
	partnerForeignId: string;
	partnerTypeForeignId: string;
	isEnable: boolean;
};
export type PartnerItemResponse = {
	id: string;
	partnerForeignId: string;
	isEnable: boolean;

	partnerType: {
		id: string;
		name: string;
	};
};
export type PartnerItem = PartnerItemResponse & {
	partnerTypeForeignId: string;
};
