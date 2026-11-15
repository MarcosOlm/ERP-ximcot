import { api } from "#/integrations/api/axios";
import {
	moduleCreateMapper,
	moduleResponseMapper,
	moduleUpdateMapper,
} from "./module-mapper";
import type {
	ModuleCreateForm,
	ModuleListResponse,
	ModuleResponse,
	ModuleUpdateForm,
	ModuleUpdateRequest,
} from "./module-type";
export async function createModule(input: ModuleCreateForm) {
	const { data } = await api.post<ModuleResponse>(
		"/modules",
		moduleCreateMapper(input),
	);
	return moduleResponseMapper(data);
}
export async function updateModule(
	input: ModuleUpdateForm,
	identity: Pick<ModuleUpdateRequest, "id">,
) {
	const mapped = moduleUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<ModuleResponse>(
		`/modules/${encodeURIComponent(id)}`,
		body,
	);
	return moduleResponseMapper(data);
}
export async function listModules() {
	const { data } = await api.get<ModuleListResponse>("/modules");
	return data.modules.map(moduleResponseMapper);
}
export async function getModule(id: string) {
	const { data } = await api.get<ModuleResponse>(
		`/modules/${encodeURIComponent(id)}`,
	);
	return moduleResponseMapper(data);
}
