import type {
	User,
	UserCreateForm,
	UserCreateRequest,
	UserResponse,
	UserUpdateForm,
	UserUpdateRequest,
} from "./user-type";
export const userCreateMapper = (input: UserCreateForm): UserCreateRequest => ({
	username: input.username,
	document: input.document,
	email: input.email,
	telephone: input.telephone,
	password: input.password,
});
export const userUpdateMapper = (
	input: UserUpdateForm,
	identity: Pick<UserUpdateRequest, "id">,
): UserUpdateRequest => ({
	id: identity.id,
	username: input.username,
	document: input.document,
	email: input.email,
	telephone: input.telephone,
	password: input.password,
});
export const userResponseMapper = (input: UserResponse): User => ({
	id: input.id,
	username: input.username,
	document: input.document,
	email: input.email,
	telephone: input.telephone,
	permissions: input.permissions,
	employments: input.employments,
});
