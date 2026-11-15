import { api } from "#/integrations/api/axios";
import {
	userCreateMapper,
	userResponseMapper,
	userUpdateMapper,
} from "./user-mapper";
import type {
	UserCreateForm,
	UserListResponse,
	UserResponse,
	UserUpdateForm,
	UserUpdateRequest,
} from "./user-type";
export async function createUser(input: UserCreateForm) {
	const { data } = await api.post<UserResponse>(
		"/users",
		userCreateMapper(input),
	);
	return userResponseMapper(data);
}
export async function updateUser(
	input: UserUpdateForm,
	identity: Pick<UserUpdateRequest, "id">,
) {
	const mapped = userUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<UserResponse>(
		`/users/${encodeURIComponent(id)}`,
		body,
	);
	return userResponseMapper(data);
}
export async function listUsers() {
	const { data } = await api.get<UserListResponse>("/users");
	return data.users.map(userResponseMapper);
}
export async function getUser(id: string) {
	const { data } = await api.get<UserResponse>(
		`/users/${encodeURIComponent(id)}`,
	);
	return userResponseMapper(data);
}
