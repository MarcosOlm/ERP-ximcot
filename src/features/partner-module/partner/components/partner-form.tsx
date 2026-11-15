import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { useCreatePartner, useUpdatePartner } from "../partner-hook";
import { partnerCreateSchema, partnerUpdateSchema } from "../partner-schema";
import type {
	Partner,
	PartnerCreateForm,
	PartnerUpdateForm,
} from "../partner-type";
type FormValues = PartnerUpdateForm & { partnerTypeForeignId: string[] };
const fields = [
	["name", "Nome"],
	["companyName", "Nome fantasia"],
	["document", "Documento"],
	["cepCode", "CEP"],
	["street", "Rua"],
	["homeNumber", "Número"],
	["neighborhood", "Bairro"],
	["city", "Cidade"],
	["state", "Estado"],
] as const;
const optional = [
	["email", "E-mail"],
	["telephone", "Telefone"],
	["addressComplementInfo", "Complemento"],
	["additionalAddressInfo", "Referência"],
] as const;
export function PartnerForm({
	partner,
	types,
	onSaved,
	registerSubmit,
	onFailed,
}: {
	partner?: Partner;
	types: { id: string; name: string }[];
	onSaved: (partner: Partner) => void;
	registerSubmit: (submit: (() => Promise<void>) | null) => void;
	onFailed: () => void;
}) {
	const formRef = useRef<HTMLFormElement>(null);
	useEffect(() => {
		registerSubmit(async () => {
			if (!formRef.current?.reportValidity())
				throw new Error("Campos obrigatórios");
			formRef.current.requestSubmit();
		});
		return () => registerSubmit(null);
	}, [registerSubmit]);
	const [values, setValues] = useState<FormValues>(() => ({
		name: partner?.name ?? "",
		companyName: partner?.companyName ?? "",
		document: partner?.document ?? "",
		email: partner?.email ?? null,
		telephone: partner?.telephone ?? null,
		cepCode: partner?.cepCode ?? "",
		street: partner?.street ?? "",
		homeNumber: partner?.homeNumber ?? "",
		neighborhood: partner?.neighborhood ?? "",
		city: partner?.city ?? "",
		state: partner?.state ?? "",
		addressComplementInfo: partner?.addressComplementInfo ?? null,
		additionalAddressInfo: partner?.additionalAddressInfo ?? null,
		isEnable: partner?.isEnable ?? true,
		partnerTypeForeignId:
			partner?.partnerItems.map((item) => item.partnerType.id) ?? [],
	}));
	const [error, setError] = useState("");
	const create = useCreatePartner();
	const update = useUpdatePartner();
	const change = (key: keyof FormValues, value: string | null) =>
		setValues((current) => ({ ...current, [key]: value }));
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const parsed = (
			partner ? partnerUpdateSchema : partnerCreateSchema
		).safeParse(values);
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Confira os campos.");
			onFailed();
			return;
		}
		try {
			const saved = partner
				? await update.mutateAsync({
						input: parsed.data as PartnerUpdateForm,
						identity: { id: partner.id },
					})
				: await create.mutateAsync(parsed.data as PartnerCreateForm);
			setError("");
			onSaved(saved);
		} catch {
			setError("Não foi possível salvar o parceiro.");
			onFailed();
		}
	}
	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form
					ref={formRef}
					onSubmit={submit}
					className="grid gap-md sm:grid-cols-2"
				>
					<h2 className="sm:col-span-2 text-lg font-medium">
						Dados do parceiro
					</h2>
					{fields.map(([key, label]) => (
						<label key={key} htmlFor={`partner-${key}`} className="grid gap-1">
							{label}
							<Input
								id={`partner-${key}`}
								required
								value={values[key]}
								onChange={(e) => change(key, e.target.value)}
							/>
						</label>
					))}
					{optional.map(([key, label]) => (
						<label key={key} htmlFor={`partner-${key}`} className="grid gap-1">
							{label}
							<Input
								id={`partner-${key}`}
								type={key === "email" ? "email" : "text"}
								value={values[key] ?? ""}
								onChange={(e) => change(key, e.target.value || null)}
							/>
						</label>
					))}
					{!partner && (
						<fieldset className="sm:col-span-2 grid gap-sm">
							<legend className="font-medium">Tipos</legend>
							<div className="flex flex-wrap gap-md">
								{types.map((type) => (
									<label key={type.id} className="flex items-center gap-xs">
										<input
											type="checkbox"
											checked={values.partnerTypeForeignId.includes(type.id)}
											onChange={(e) =>
												setValues((current) => ({
													...current,
													partnerTypeForeignId: e.target.checked
														? [...current.partnerTypeForeignId, type.id]
														: current.partnerTypeForeignId.filter(
																(id) => id !== type.id,
															),
												}))
											}
										/>
										{type.name}
									</label>
								))}
							</div>
						</fieldset>
					)}
					{partner && (
						<label className="flex items-center gap-sm">
							<input
								type="checkbox"
								checked={values.isEnable}
								onChange={(e) =>
									setValues((current) => ({
										...current,
										isEnable: e.target.checked,
									}))
								}
							/>
							Ativo
						</label>
					)}
					{error && (
						<p role="alert" className="text-destructive sm:col-span-2">
							{error}
						</p>
					)}
					<div className="sm:col-span-2">
						<Button
							type="submit"
							disabled={create.isPending || update.isPending}
						>
							{create.isPending || update.isPending
								? "Salvando..."
								: "Salvar parceiro"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
