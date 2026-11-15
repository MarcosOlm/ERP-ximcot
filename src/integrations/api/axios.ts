import { create } from "axios";
import { companyTokenStore } from "#/stores/company-token.store";

export const api = create({
	baseURL: "http://localhost:5000",
	withCredentials: true,
});

api.interceptors.request.use((config) => {
	const token = companyTokenStore.getState().token;

	if (token) {
		config.headers.set("Company", token);
	}

	return config;
});
