import type { z } from "zod";
import type { branchCreateSchema, branchUpdateSchema } from "./branch-schema";
export type BranchCreateForm = z.infer<typeof branchCreateSchema>;
export type BranchUpdateForm = z.infer<typeof branchUpdateSchema>;
export type BranchCreateRequest = {
	name: string;
	branchOrder: string;
	document: string;
	companyForeignId: string;
};
export type BranchUpdateRequest = {
	id: string;
	name: string;
	branchOrder: string;
	document: string;
	companyForeignId: string;
};
export type BranchResponse = {
	id: string;
	name: string;
	branchOrder: string;
	document: string | null;
	companyForeignId: string;
};
export type Branch = BranchResponse & {};
export type BranchListResponse = {
	branchs: {
		id: string;
		name: string;
		branchOrder: string;
		document: string | null;
		companyForeignId: string;
	}[];
};
