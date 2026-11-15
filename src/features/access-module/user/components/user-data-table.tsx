import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { User } from "../user-type";
const helper = createColumnHelper<DataTableFeatures, User>();
const columns = helper.columns([
	helper.accessor("username", {
		header: "Usuário",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("document", {
		header: "Documento",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("email", {
		header: "E-mail",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("telephone", {
		header: "Telefone",
		cell: (info) => info.getValue() ?? "—",
	}),
]);
export function UserDataTable({ items }: { items: User[] }) {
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
							navigate({ to: "/usuarios/$id", params: { id: item.id } })
						}
					>
						Alterar usuário
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
