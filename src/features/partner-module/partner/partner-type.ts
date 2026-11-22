import type { z } from "zod";
import type {
	partnerCreateSchema,
	partnerUpdateSchema,
} from "./partner-schema";
export type PartnerCreateForm = z.infer<typeof partnerCreateSchema>;
export type PartnerUpdateForm = z.infer<typeof partnerUpdateSchema>;
export type PartnerCreateRequest = {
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
	partnerTypeForeignId: string[];
};
export type PartnerUpdateRequest = {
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
export type PartnerResponse = {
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
	partnerItems: {
		id: string;
		partnerForeignId: string;
		isEnable: boolean;
		partnerType: { id: string; name: string };
	}[];
};
export type Partner = PartnerResponse & {};
export type PartnerListResponse = {
	partners: {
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
		partnerItems: {
			id: string;
			partnerForeignId: string;
			isEnable: boolean;
			partnerType: { id: string; name: string };
		}[];
	}[];
};
