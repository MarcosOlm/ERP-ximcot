import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import type * as React from "react";

export const Dialog = DialogPrimitive.Root;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;
export function DialogContent({
	className,
	...props
}: DialogPrimitive.Popup.Props) {
	return (
		<DialogPrimitive.Portal>
			<DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50" />
			<DialogPrimitive.Popup
				className={cn(
					"fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] max-w-lg min-w-0 -translate-x-1/2 -translate-y-1/2 gap-md overflow-y-auto rounded border bg-background p-lg shadow-lg",
					className,
				)}
				{...props}
			/>
		</DialogPrimitive.Portal>
	);
}
export function DialogFooter(props: React.ComponentProps<"div">) {
	return (
		<div
			{...props}
			className={cn(
				"flex min-w-0 flex-col-reverse gap-sm sm:flex-row sm:justify-end",
				props.className,
			)}
		/>
	);
}
