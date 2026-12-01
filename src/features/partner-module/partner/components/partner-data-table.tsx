import { useNavigate } from "@tanstack/react-router";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Partner } from "../partner-type";

const partnerTypeNames: Record<string, string> = {
	CLIENT: "Cliente",
	MANUFACTOR: "Fabricante",
	TRANSPORTER: "Transportadora",
	SUPPLIER: "Fornecedor",
};

const helper = createColumnHelper<DataTableFeatures, Partner>();
const columns = helper.columns([
	helper.accessor("name", { header: "Nome" }),
	helper.accessor("document", { header: "Documento" }),
	helper.accessor(
		(row) =>
			row.partnerItems
				.filter((item) => item.isEnable)
				.map(
					(item) =>
						partnerTypeNames[item.partnerType.name.toUpperCase()] ??
						item.partnerType.name,
				)
				.join(", "),
		{ id: "types", header: "Tipos" },
	),
	helper.accessor("isEnable", {
		header: "Ativo",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);
export function PartnersDataTable({ items }: { items: Partner[] }) {
	const navigate = useNavigate();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					<ContextMenuItem
						onClick={() =>
							navigate({ to: "/colaboradores/$id", params: { id: item.id } })
						}
					>
						Alterar parceiro
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
