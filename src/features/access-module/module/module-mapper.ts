import type {
	Module,
	ModuleCreateForm,
	ModuleCreateRequest,
	ModuleResponse,
	ModuleUpdateForm,
	ModuleUpdateRequest,
} from "./module-type";
export const moduleCreateMapper = (
	input: ModuleCreateForm,
): ModuleCreateRequest => ({
	applicationModule: input.applicationModule,
});
export const moduleUpdateMapper = (
	input: ModuleUpdateForm,
	identity: Pick<ModuleUpdateRequest, "id">,
): ModuleUpdateRequest => ({
	id: identity.id,
	applicationModule: input.applicationModule,
});
export const moduleResponseMapper = (input: ModuleResponse): Module => ({
	id: input.id,
	applicationModule: input.applicationModule,
});
