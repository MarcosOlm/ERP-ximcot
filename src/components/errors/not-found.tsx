import { ErrorPage } from "./error-page";

export function NotFound() {
	return (
		<ErrorPage code="404" title="Página não encontrada">
			A página ou o registro que você procura não foi encontrado.
		</ErrorPage>
	);
}
