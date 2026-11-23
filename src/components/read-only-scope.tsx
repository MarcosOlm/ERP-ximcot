import { createContext, type ReactNode, useContext } from "react";

const ReadOnlyContext = createContext(false);

export function useReadOnly() {
	return useContext(ReadOnlyContext);
}

export function ReadOnlyScope({
	readOnly,
	children,
}: {
	readOnly: boolean;
	children: ReactNode;
}) {
	return (
		<ReadOnlyContext.Provider value={readOnly}>
			<div
				className="contents"
				onSubmitCapture={(event) => {
					if (readOnly) {
						event.preventDefault();
						event.stopPropagation();
					}
				}}
			>
				{children}
			</div>
		</ReadOnlyContext.Provider>
	);
}
