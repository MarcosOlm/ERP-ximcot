import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type CreateInvoice = {
	deposit: number;
	code: string;
	description: string;
	aliquotaIpi: number;
	IPI: number;
	aliquotaIcms: number;
	ICMS: number;
};

const createInvoice: CreateInvoice[] = [
	{
		deposit: 1,
		code: "PROD-001",
		description: "Capacete fechado preto fosco",
		aliquotaIpi: 5,
		IPI: 17.45,
		aliquotaIcms: 18,
		ICMS: 62.82,
	},
	{
		deposit: 1,
		code: "PROD-002",
		description: "Óleo lubrificante 10W-40 1L",
		aliquotaIpi: 4,
		IPI: 3.6,
		aliquotaIcms: 18,
		ICMS: 16.2,
	},
	{
		deposit: 2,
		code: "PROD-003",
		description: "Pneu traseiro 140/70-17",
		aliquotaIpi: 8,
		IPI: 38.32,
		aliquotaIcms: 12,
		ICMS: 57.48,
	},
	{
		deposit: 2,
		code: "PROD-004",
		description: "Kit de transmissão completo",
		aliquotaIpi: 6.5,
		IPI: 15.93,
		aliquotaIcms: 12,
		ICMS: 29.4,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, CreateInvoice>();

const columns = columnHelper.columns([
	columnHelper.accessor("deposit", {
		header: "Depósito",
	}),
	columnHelper.accessor("code", {
		header: "Código",
	}),
	columnHelper.accessor("description", {
		header: "Descrição",
	}),
	columnHelper.accessor("aliquotaIpi", {
		header: "Alíquota IPI",
		cell: (info) => `${info.getValue()}%`,
	}),
	columnHelper.accessor("IPI", {
		header: "IPI",
		cell: (info) =>
			info.getValue().toLocaleString("pt-BR", {
				style: "currency",
				currency: "BRL",
			}),
	}),
	columnHelper.accessor("aliquotaIcms", {
		header: "Alíquota ICMS",
		cell: (info) => `${info.getValue()}%`,
	}),
	columnHelper.accessor("ICMS", {
		header: "ICMS",
		cell: (info) =>
			info.getValue().toLocaleString("pt-BR", {
				style: "currency",
				currency: "BRL",
			}),
	}),
]);

export function CreateInvoicesDataTable() {
	return (
		<DataTable
			columns={columns}
			data={createInvoice}
			emptyMessage="No results."
			getRowId={(invoice) => `${invoice.deposit}-${invoice.code}`}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Visualizar produto</ContextMenuItem>
					<ContextMenuItem>Alterar produto</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
