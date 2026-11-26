import { QueryClient } from "@tanstack/react-query";
import { httpStatus } from "#/components/errors/http-error";

export function getContext() {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				retry: (failureCount, error) => {
					const status = httpStatus(error);
					return !(status && status >= 400 && status < 500) && failureCount < 3;
				},
			},
		},
	});

	return {
		queryClient,
	};
}
export default function TanstackQueryProvider() {}
