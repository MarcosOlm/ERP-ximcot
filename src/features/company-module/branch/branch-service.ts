import { api } from "#/integrations/api/axios";
import {
	branchCreateMapper,
	branchResponseMapper,
	branchUpdateMapper,
} from "./branch-mapper";
import type {
	BranchCreateForm,
	BranchListResponse,
	BranchResponse,
	BranchUpdateForm,
	BranchUpdateRequest,
} from "./branch-type";
export async function createBranch(input: BranchCreateForm) {
	const { data } = await api.post<BranchResponse>(
		"/branches",
		branchCreateMapper(input),
	);
	return branchResponseMapper(data);
}
export async function updateBranch(
	input: BranchUpdateForm,
	identity: Pick<BranchUpdateRequest, "id">,
) {
	const mapped = branchUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<BranchResponse>(
		`/branches/${encodeURIComponent(id)}`,
		body,
	);
	return branchResponseMapper(data);
}
export async function listBranchs() {
	const { data } = await api.get<BranchListResponse>("/branches");
	return data.branchs.map(branchResponseMapper);
}
export async function getBranch(id: string) {
	const { data } = await api.get<BranchResponse>(
		`/branches/${encodeURIComponent(id)}`,
	);
	return branchResponseMapper(data);
}
