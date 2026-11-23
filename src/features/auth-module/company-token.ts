export type CompanyTokenPayload = {
	id: string;
	name: string;
	company: string;
	companyName: string;
};

export function getCompanyFromToken(
	token: string | undefined,
): CompanyTokenPayload | null {
	if (!token) return null;

	try {
		const payload = token.split(".")[1];
		if (!payload) return null;

		const normalizedPayload = payload
			.replace(/-/g, "+")
			.replace(/_/g, "/")
			.padEnd(Math.ceil(payload.length / 4) * 4, "=");
		const bytes = Uint8Array.from(atob(normalizedPayload), (character) =>
			character.charCodeAt(0),
		);
		const decoded = JSON.parse(new TextDecoder().decode(bytes)) as {
			id?: unknown;
			name?: unknown;
			company?: unknown;
			companyName?: unknown;
		};

		if (
			typeof decoded.id !== "string" ||
			typeof decoded.name !== "string" ||
			typeof decoded.company !== "string"
		) {
			return null;
		}

		return {
			id: decoded.id,
			name: decoded.name,
			company: decoded.company,
			companyName:
				typeof decoded.companyName === "string"
					? decoded.companyName
					: decoded.name,
		};
	} catch {
		return null;
	}
}
