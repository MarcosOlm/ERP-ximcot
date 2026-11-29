import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
	h1: ({ children }) => (
		<h3 className="mt-md text-md-display first:mt-0">{children}</h3>
	),
	h2: ({ children }) => (
		<h4 className="mt-md text-sm-display first:mt-0">{children}</h4>
	),
	h3: ({ children }) => (
		<h5 className="mt-md text-sm-body font-semibold first:mt-0">{children}</h5>
	),
	h4: ({ children }) => (
		<h6 className="mt-md text-sm-body font-semibold first:mt-0">{children}</h6>
	),
	h5: ({ children }) => (
		<p className="mt-md text-sm-body font-semibold first:mt-0">{children}</p>
	),
	h6: ({ children }) => (
		<p className="mt-md text-sm-body font-medium first:mt-0">{children}</p>
	),
	p: ({ children }) => (
		<p className="mt-sm leading-relaxed first:mt-0">{children}</p>
	),
	ul: ({ children }) => (
		<ul className="mt-sm list-disc space-y-1 pl-lg first:mt-0">{children}</ul>
	),
	ol: ({ children }) => (
		<ol className="mt-sm list-decimal space-y-1 pl-lg first:mt-0">
			{children}
		</ol>
	),
	li: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
	a: ({ children, href, node: _node, ...props }) => (
		<a
			{...props}
			href={href}
			target="_blank"
			rel="noreferrer noopener"
			className="font-medium text-primary underline underline-offset-2 hover:text-primary/80 focus-visible:outline focus-visible:outline-ring"
		>
			{children}
		</a>
	),
	blockquote: ({ children }) => (
		<blockquote className="mt-sm border-l-2 border-primary pl-md text-muted-foreground first:mt-0">
			{children}
		</blockquote>
	),
	pre: ({ children }) => (
		<pre className="mt-sm max-w-full overflow-x-auto rounded border border-border bg-background p-md font-mono text-xs leading-relaxed first:mt-0 [&_code]:bg-transparent [&_code]:p-0">
			{children}
		</pre>
	),
	code: ({ children, className }) => (
		<code
			className={`${className ?? ""} rounded bg-background px-1 py-0.5 font-mono text-xs break-words`}
		>
			{children}
		</code>
	),
	table: ({ children }) => (
		<div className="mt-sm max-w-full overflow-x-auto rounded border border-border first:mt-0">
			<table className="w-full min-w-max border-collapse text-left text-xs">
				{children}
			</table>
		</div>
	),
	thead: ({ children }) => <thead className="bg-background">{children}</thead>,
	tbody: ({ children }) => (
		<tbody className="divide-y divide-border">{children}</tbody>
	),
	tr: ({ children }) => <tr>{children}</tr>,
	th: ({ children }) => (
		<th className="border-r border-border px-sm py-sm font-semibold last:border-r-0">
			{children}
		</th>
	),
	td: ({ children }) => (
		<td className="border-r border-border px-sm py-sm align-top last:border-r-0">
			{children}
		</td>
	),
	hr: () => <hr className="my-md border-border" />,
	input: ({ node: _node, ...props }) => (
		<input {...props} className="mr-sm accent-primary" disabled />
	),
	img: ({ alt }) => (
		<span className="text-muted-foreground">
			{alt ? `[Imagem: ${alt}]` : "[Imagem]"}
		</span>
	),
};

export function AssistantMarkdown({ children }: { children: string }) {
	return (
		<div className="min-w-0 wrap-anywhere rounded bg-muted p-md text-sm-body text-foreground">
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				components={components}
				skipHtml
			>
				{children}
			</ReactMarkdown>
		</div>
	);
}
