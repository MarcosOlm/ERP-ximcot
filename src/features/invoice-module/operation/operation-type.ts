import type { z } from "zod";
import type {
	operationCreateSchema,
	operationUpdateSchema,
} from "./operation-schema";
export type OperationCreateForm = z.infer<typeof operationCreateSchema>;
export type OperationUpdateForm = z.infer<typeof operationUpdateSchema>;
export type OperationCreateRequest = {
	name: string;
	isInput: boolean;
};
export type OperationUpdateRequest = {
	id: string;
	name: string;
	isInput: boolean;
};
export type OperationResponse = {
	id: string;
	name: string;
	isInput: boolean;
};
export type Operation = OperationResponse & {};
export type OperationListResponse = {
	operations: {
		id: string;
		name: string;
		isInput: boolean;
	}[];
};
