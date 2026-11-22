import { cn } from "cn";
import { DayPicker, type DayPickerProps } from "react-day-picker";

export function Calendar({ className, ...props }: DayPickerProps) {
	return (
		<DayPicker
			className={cn("p-3", className)}
			classNames={{
				months: "flex flex-col gap-4",
				month_caption: "flex justify-center pt-1 font-medium",
				caption_label: "text-sm font-medium",
				nav: "flex items-center justify-between",
				button_previous: "absolute left-3 top-3 rounded p-1 hover:bg-muted",
				button_next: "absolute right-3 top-3 rounded p-1 hover:bg-muted",
				month_grid: "w-full border-collapse",
				weekdays: "flex",
				weekday: "w-9 text-center text-muted-foreground",
				week: "flex",
				day: "size-9 text-center",
				day_button: "size-9 rounded hover:bg-muted",
				selected: "rounded bg-primary text-primary-foreground",
				today: "font-bold",
				outside: "text-muted-foreground opacity-50",
			}}
			{...props}
		/>
	);
}
