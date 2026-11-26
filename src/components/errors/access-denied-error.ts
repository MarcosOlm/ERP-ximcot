import type { ForbiddenReason } from "./forbidden";

export class AccessDeniedError extends Error {
	constructor(public readonly reason: ForbiddenReason) {
		super("Acesso negado");
		this.name = "AccessDeniedError";
	}
}
