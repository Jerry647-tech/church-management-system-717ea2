import { createFileRoute } from '@tanstack/react-router'
import { Workspace, type View } from '../components/Workspace'

export const Route = createFileRoute('/')({
  validateSearch: (
    search: Record<string, unknown>,
  ): { view?: Exclude<View, 'dashboard'> } => ({
    view:
      search.view === 'members' || search.view === 'attendance'
        ? search.view
        : undefined,
  }),
  component: WorkspaceRoute,
})

function WorkspaceRoute() {
  const { view = 'dashboard' } = Route.useSearch()
  const navigate = Route.useNavigate()
  return (
    <Workspace
      view={view}
      onNavigate={(next) =>
        void navigate({
          to: '/',
          search: { view: next === 'dashboard' ? undefined : next },
        })
      }
    />
  )
}
