import {
	Banknote,
	Building2,
	ChevronRight,
	type LucideIcon,
	Package,
	ReceiptText,
	ShieldCheck,
	ShoppingCart,
	Users,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "#/components/ui/button";
import { Card, CardContent } from "#/components/ui/card";
import { Checkbox } from "#/components/ui/checkbox";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "#/components/ui/collapsible";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "#/components/ui/field";
import { SelectCombobox } from "#/components/ui/select-combobox";
import type { User } from "#/features/access-module/user/user-type";
import { useCreatePermission, useUpdatePermission } from "../permission-hook";

const methodNames: Record<string, string> = {
	GET: "Visualizar",
	POST: "Criar",
	PUT: "Alterar",
	DELETE: "Excluir/Cancelar",
};
const moduleNames: Record<string, string> = {
	ACCESS: "Acesso",
	CASHIER: "Caixa",
	COMPANY: "Empresa",
	INVOICE: "Lançamentos",
	ORDER: "Pedidos",
	PARTNER: "Parceiros",
	PRODUCT: "Produtos",
};
const moduleIcons: Record<string, LucideIcon> = {
	ACCESS: ShieldCheck,
	CASHIER: Banknote,
	COMPANY: Building2,
	INVOICE: ReceiptText,
	ORDER: ShoppingCart,
	PARTNER: Users,
	PRODUCT: Package,
};
const methodOrder = ["GET", "POST", "PUT", "DELETE"];
const keyOf = (moduleId: string, methodId: string) => `${moduleId}:${methodId}`;

export function PermissionForm({
	user,
	modules,
	methods,
	onSaved,
}: {
	user: User;
	modules: { id: string; applicationModule: string }[];
	methods: { id: string; method: string }[];
	onSaved: () => Promise<void>;
}) {
	const [moduleId, setModuleId] = useState("");
	const [draft, setDraft] = useState<Record<string, boolean>>({});
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const create = useCreatePermission();
	const update = useUpdatePermission();
	const visibleMethods = methods
		.filter((item) => methodOrder.includes(item.method.toUpperCase()))
		.sort(
			(a, b) =>
				methodOrder.indexOf(a.method.toUpperCase()) -
				methodOrder.indexOf(b.method.toUpperCase()),
		);
	const visibleModules = moduleId
		? modules.filter((item) => item.id === moduleId)
		: modules;

	function existing(moduleForeignId: string, methodForeignId: string) {
		return user.permissions.find(
			(item) =>
				item.module.id === moduleForeignId &&
				item.permissionMethod.id === methodForeignId,
		);
	}
	function checked(moduleForeignId: string, methodForeignId: string) {
		return (
			draft[keyOf(moduleForeignId, methodForeignId)] ??
			existing(moduleForeignId, methodForeignId)?.isEnable ??
			false
		);
	}
	const hasChanges = modules.some((module) =>
		visibleMethods.some((method) => {
			const key = keyOf(module.id, method.id);
			return (
				key in draft &&
				draft[key] !== (existing(module.id, method.id)?.isEnable ?? false)
			);
		}),
	);
	function setChecked(
		moduleForeignId: string,
		methodForeignId: string,
		value: boolean,
	) {
		setDraft((current) => ({
			...current,
			[keyOf(moduleForeignId, methodForeignId)]: value,
		}));
	}
	function setAll(moduleForeignId: string, value: boolean) {
		setDraft((current) => {
			const next = { ...current };
			for (const method of visibleMethods)
				next[keyOf(moduleForeignId, method.id)] = value;
			return next;
		});
	}
	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const changes = modules.flatMap((module) =>
			visibleMethods.flatMap((method) => {
				const key = keyOf(module.id, method.id);
				if (!(key in draft)) return [];
				const previous = existing(module.id, method.id);
				if (draft[key] === (previous?.isEnable ?? false)) return [];
				return [
					{
						key,
						moduleId: module.id,
						methodId: method.id,
						previous,
						enabled: draft[key],
					},
				];
			}),
		);
		if (!changes.length) return;
		setSaving(true);
		setError("");
		try {
			const results = await Promise.allSettled(
				changes.map(
					({ moduleId: selectedModule, methodId, previous, enabled }) =>
						previous
							? update.mutateAsync({
									input: { isEnable: enabled },
									identity: {
										userForeignId: user.id,
										moduleForeignId: selectedModule,
										permissionMethodForeignId: methodId,
									},
								})
							: create.mutateAsync({
									userForeignId: user.id,
									moduleForeignId: selectedModule,
									permissionMethodForeignId: methodId,
									isEnable: true,
								}),
				),
			);
			const succeeded = changes.filter(
				(_, index) => results[index].status === "fulfilled",
			);
			if (succeeded.length) {
				await onSaved();
				setDraft((current) => {
					const next = { ...current };
					for (const item of succeeded) delete next[item.key];
					return next;
				});
			}
			if (results.some((result) => result.status === "rejected"))
				setError("Algumas permissões não foram salvas. Tente novamente.");
		} catch {
			setError("Não foi possível atualizar as permissões.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<Card className="m-0 rounded">
			<CardContent>
				<form onSubmit={submit} className="grid gap-lg">
					<FieldSet>
						<FieldLegend>Permissões</FieldLegend>
						<FieldDescription>
							Marque os acessos que este usuário deve ter.
						</FieldDescription>
						<FieldGroup className="gap-md">
							<Field>
								<FieldLabel htmlFor="permission-module">Módulo</FieldLabel>
								<SelectCombobox
									id="permission-module"
									disabled={saving}
									value={moduleId}
									onChange={(event) => setModuleId(event.target.value)}
								>
									<option value="">Todos os módulos</option>
									{modules.map((module) => (
										<option key={module.id} value={module.id}>
											{moduleNames[module.applicationModule.toUpperCase()] ??
												module.applicationModule}
										</option>
									))}
								</SelectCombobox>
							</Field>
							<ul
								className="rounded border border-border"
								aria-label="Árvore de permissões"
							>
								{visibleModules.map((module) => {
									const ModuleIcon =
										moduleIcons[module.applicationModule.toUpperCase()] ??
										Package;
									const allChecked =
										visibleMethods.length > 0 &&
										visibleMethods.every((method) =>
											checked(module.id, method.id),
										);
									const someChecked = visibleMethods.some((method) =>
										checked(module.id, method.id),
									);
									return (
										<li
											key={module.id}
											className="border-b border-border last:border-b-0"
										>
											<Collapsible
												key={`${module.id}-${moduleId}`}
												defaultOpen={moduleId === module.id}
											>
												<CollapsibleTrigger className="group flex w-full items-center gap-sm px-md py-sm text-left text-sm font-medium hover:bg-muted/50">
													<ChevronRight className="size-4 text-muted-foreground transition-transform group-data-[open]:rotate-90" />
													<ModuleIcon className="size-4 text-muted-foreground" />
													{moduleNames[
														module.applicationModule.toUpperCase()
													] ?? module.applicationModule}
												</CollapsibleTrigger>
												<CollapsibleContent className="ml-lg border-l border-border pb-sm pl-md">
													<Field
														orientation="horizontal"
														className="gap-sm px-sm py-1"
													>
														<Checkbox
															id={`all-${module.id}`}
															disabled={saving}
															checked={allChecked}
															indeterminate={someChecked && !allChecked}
															onCheckedChange={(value) =>
																setAll(module.id, value)
															}
														/>
														<FieldLabel htmlFor={`all-${module.id}`}>
															Todos
														</FieldLabel>
													</Field>
													{visibleMethods.map((method) => (
														<Field
															key={method.id}
															orientation="horizontal"
															className="gap-sm px-sm py-1"
														>
															<Checkbox
																id={`permission-${module.id}-${method.id}`}
																disabled={saving}
																checked={checked(module.id, method.id)}
																onCheckedChange={(value) =>
																	setChecked(module.id, method.id, value)
																}
															/>
															<FieldLabel
																htmlFor={`permission-${module.id}-${method.id}`}
															>
																{methodNames[method.method.toUpperCase()]}
															</FieldLabel>
														</Field>
													))}
												</CollapsibleContent>
											</Collapsible>
										</li>
									);
								})}
							</ul>
							{error && <FieldError>{error}</FieldError>}
							<Button
								type="submit"
								disabled={saving || !hasChanges}
								className="w-fit"
							>
								{saving ? "Salvando..." : "Salvar permissões"}
							</Button>
						</FieldGroup>
					</FieldSet>
				</form>
			</CardContent>
		</Card>
	);
}
