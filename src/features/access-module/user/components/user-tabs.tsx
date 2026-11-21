import { useCallback, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { PermissionForm } from "#/features/access-module/permission/components/permission-form";
import { EmploymentForm } from "#/features/company-module/employment/components/employment-form";
import { getUser } from "../user-service";
import type { User } from "../user-type";
import { UserForm } from "./user-form";

export function UserTabs({
	initialUser,
	modules,
	methods,
	branches,
}: {
	initialUser?: User;
	modules: { id: string; applicationModule: string }[];
	methods: { id: string; method: string }[];
	branches: { id: string; name: string }[];
}) {
	const [user, setUser] = useState(initialUser);
	const [active, setActive] = useState("general");
	const [, setWaiting] = useState<string | null>(null);
	const pendingTab = useRef<string | null>(null);
	const [submitUser, setSubmitUser] = useState<(() => Promise<void>) | null>(
		null,
	);
	const registerSubmit = useCallback(
		(submit: (() => Promise<void>) | null) =>
			setSubmitUser(submit ? () => submit : null),
		[],
	);
	async function changeTab(next: string) {
		if (next === "general" || user) {
			pendingTab.current = null;
			setWaiting(null);
			setActive(next);
			return;
		}
		if (!submitUser || pendingTab.current) return;
		pendingTab.current = next;
		setWaiting(next);
		try {
			await submitUser();
		} catch {
			pendingTab.current = null;
			setWaiting(null);
		}
	}
	async function refresh() {
		if (user) setUser(await getUser(user.id));
	}
	return (
		<Tabs value={active} onValueChange={(value) => void changeTab(value)}>
			<TabsList variant="line" className="w-full justify-start">
				<TabsTrigger value="general">Dados gerais</TabsTrigger>
				<TabsTrigger value="permissions">Permissões</TabsTrigger>
				<TabsTrigger value="branches">Filiais</TabsTrigger>
			</TabsList>
			<TabsContent value="general">
				<UserForm
					item={user}
					registerSubmit={registerSubmit}
					onFailed={() => {
						pendingTab.current = null;
						setWaiting(null);
					}}
					onSaved={(saved) => {
						setUser(saved);
						if (pendingTab.current) {
							setActive(pendingTab.current);
							pendingTab.current = null;
							setWaiting(null);
						}
					}}
				/>
			</TabsContent>
			<TabsContent value="permissions">
				{user && (
					<PermissionForm
						user={user}
						modules={modules}
						methods={methods}
						onSaved={refresh}
					/>
				)}
			</TabsContent>
			<TabsContent value="branches">
				{user && (
					<EmploymentForm user={user} branches={branches} onSaved={refresh} />
				)}
			</TabsContent>
		</Tabs>
	);
}
