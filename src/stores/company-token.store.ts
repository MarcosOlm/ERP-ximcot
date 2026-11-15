import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type companyTokenState = {
	token: string | undefined;
	setToken: (companyToken: string) => void;
};

export const companyTokenStore = create<companyTokenState>()(
	persist(
		(set) => ({
			token: undefined,
			setToken: (companyToken: string) => set({ token: companyToken }),
		}),
		{
			name: "company-token",
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);
