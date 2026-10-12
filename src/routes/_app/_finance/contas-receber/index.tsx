import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/_finance/contas-receber/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_app/_finance/contas-receber/"!</div>
}
