import type { z } from "zod";
import type { moduleCreateSchema, moduleUpdateSchema } from "./module-schema";
export type ModuleCreateForm = z.infer<typeof moduleCreateSchema>;
export type ModuleUpdateForm = z.infer<typeof moduleUpdateSchema>;
export type ModuleCreateRequest = {
	applicationModule: string;
};
export type ModuleUpdateRequest = {
	id: string;
	applicationModule: string;
};
export type ModuleResponse = {
	id: string;
	applicationModule: string;
};
export type Module = ModuleResponse & {};
export type ModuleListResponse = {
	modules: { id: string; applicationModule: string }[];
};
