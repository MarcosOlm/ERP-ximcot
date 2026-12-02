import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { Input } from "#/components/ui/input";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { Switch } from "#/components/ui/switch";
import { brazilianStates } from "#/lib/brazilian-states";
import { useCreatePartner, useUpdatePartner } from "../partner-hook";
import { partnerCreateSchema, partnerUpdateSchema } from "../partner-schema";
import type {
	Partner,
	PartnerCreateForm,
	PartnerUpdateForm,
} from "../partner-type";

type FormValues = Omit<PartnerUpdateForm, "state"> & {
	state: string;
	partnerTypeForeignId: string[];
};
const fields = [
	["name", "Nome", "Nome completo ou razão social"],
	["companyName", "Nome fantasia", "Nome comercial"],
	["document", "Documento", "CPF ou CNPJ"],
	["cepCode", "CEP", "00000-000"],
	["street", "Rua", "Ex.: Rua da Aurora"],
	["homeNumber", "Número", "Ex.: 123"],
	["neighborhood", "Bairro", "Ex.: Boa Vista"],
	["city", "Cidade", "Ex.: Recife"],
	["state", "Estado"],
] as const;
const optional = [
	["email", "E-mail", "nome@empresa.com.br"],
	["telephone", "Telefone", "(81) 91234-5678"],
	["addressComplementInfo", "Complemento", "Ex.: Sala 201"],
	["additionalAddressInfo", "Referência", "Ex.: Próximo à praça"],
] as const;
export function PartnerForm({
	partner,
	onSaved,
	registerSubmit,
	onFailed,
}: {
	partner?: Partner;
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
		partnerTypeForeignId: [],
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
					<FieldSet className="sm:col-span-2">
						<FieldLegend>Dados do parceiro</FieldLegend>
						<FieldDescription>Preencha os campos para salvar.</FieldDescription>
						<FieldGroup className="grid gap-md sm:grid-cols-2">
							{fields.map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`partner-${key}`}>{label}</FieldLabel>
									{key === "state" ? (
										<SelectCombobox
											id="partner-state"
											required
											value={values.state}
											onChange={(e) => change("state", e.target.value)}
										>
											<option value="">Selecione a UF</option>
											{brazilianStates.map((state) => (
												<option key={state} value={state}>
													{state}
												</option>
											))}
										</SelectCombobox>
									) : (
										<Input
											id={`partner-${key}`}
											placeholder={placeholder}
											required
											mask={key === "document" ? "document" : undefined}
											value={values[key]}
											onChange={(e) => change(key, e.target.value)}
										/>
									)}
								</Field>
							))}
							{optional.map(([key, label, placeholder]) => (
								<Field key={key} className="grid gap-1">
									<FieldLabel htmlFor={`partner-${key}`}>{label}</FieldLabel>
									<Input
										id={`partner-${key}`}
										placeholder={placeholder}
										type={key === "email" ? "email" : "text"}
										mask={key === "telephone" ? "telephone" : undefined}
										value={values[key] ?? ""}
										onChange={(e) => change(key, e.target.value || null)}
									/>
								</Field>
							))}
							{partner && (
								<Field
									className="flex items-center gap-sm"
									orientation="horizontal"
								>
									<Switch
										id="partner-form-switch-1"
										checked={values.isEnable}
										onCheckedChange={(checked) =>
											setValues((current) => ({
												...current,
												isEnable: checked,
											}))
										}
									/>
									<FieldLabel htmlFor="partner-form-switch-1">Ativo</FieldLabel>
								</Field>
							)}
							{error && (
								<FieldError className="sm:col-span-2">{error}</FieldError>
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
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
