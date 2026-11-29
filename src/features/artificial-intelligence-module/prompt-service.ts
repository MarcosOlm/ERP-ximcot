import { api } from "#/integrations/api/axios";

export async function sendPrompt(prompt: string, signal: AbortSignal) {
	const { data } = await api.post<{ answer: string }>(
		"/prompt",
		{ prompt },
		{ signal, timeout: 180_000 },
	);
	if (typeof data.answer !== "string" || !data.answer.trim()) {
		throw new Error("Invalid assistant response");
	}
	return data.answer;
}
