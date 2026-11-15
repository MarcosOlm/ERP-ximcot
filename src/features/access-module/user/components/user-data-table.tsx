import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type User = {
	id: string;
	username: string;
	document: string;
	email: string;
	telephone: string;
};

const users: User[] = [
	{
		id: "usuario-1",
		username: "admin",
		document: "505.114.888-65",
		email: "admin@ximcot.com.br",
		telephone: "(83) 98765-4321",
	},
	{
		id: "usuario-2",
		username: "maria.silva",
		document: "714.225.990-04",
		email: "maria@ximcot.com.br",
		telephone: "(83) 99876-5432",
	},
	{
		id: "usuario-3",
		username: "carlos.souza",
		document: "092.336.771-20",
		email: "carlos@ximcot.com.br",
		telephone: "(81) 98765-1234",
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, User>();

const columns = columnHelper.columns([
	columnHelper.accessor("username", { header: "Usuário" }),
	columnHelper.accessor("document", { header: "Documento" }),
	columnHelper.accessor("email", { header: "E-mail" }),
	columnHelper.accessor("telephone", { header: "Telefone" }),
]);

export function UserDataTable() {
	return (
		<DataTable
			columns={columns}
			data={users}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(user) => user.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar usuário</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
