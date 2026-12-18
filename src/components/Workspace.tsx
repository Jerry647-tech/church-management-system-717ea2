import { useEffect, useState, type ChangeEvent, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  ClipboardCheck,
  Download,
  HandHeart,
  ImagePlus,
  LayoutDashboard,
  Menu,
  MessagesSquare,
  Moon,
  Search,
  Settings,
  Sun,
  Users,
  UserRoundPlus,
  X,
} from 'lucide-react'
import {
  checkIns,
  demoToday,
  events,
  members,
  periods,
  visitors,
  type CheckIn,
  type Member,
} from '../lib/demo'
import {
  downloadCsv,
  financeRows,
  formatCount,
  formatDate,
  formatMoney,
  matchesMember,
} from '../lib/workspace'
import { Attendance, CheckInForm } from './Attendance'
import { Dashboard } from './Dashboard'
import { MemberForm, MemberProfile, Members } from './Members'
import { Avatar, DateTile, EmptyState, Modal, SearchField } from './ui'

export type View = 'dashboard' | 'members' | 'attendance'
type PanelName =
  | 'visitors'
  | 'finance'
  | 'calendar'
  | 'messaging'
  | 'reports'
  | 'settings'
  | 'help'
  | 'search'
  | 'notifications'
  | 'member'
  | 'editMember'
  | 'checkIn'
  | 'event'
type Overlay = { name: PanelName; id?: string }

const pageNames = {
  dashboard: 'Dashboard',
  members: 'Members',
  attendance: 'Attendance',
}
const notifications = [
  {
    title: 'Two visitors need follow-up',
    description:
      'Hannah Cole and Miriam Stone are waiting for a first follow-up.',
    icon: UserRoundPlus,
    panel: 'visitors',
    id: undefined,
  },
  {
    title: 'Sunday Worship is coming up',
    description: 'December 20 · 9:00 AM · Main Sanctuary',
    icon: CalendarDays,
    panel: 'event',
    id: 'sunday',
  },
] as const

export function Workspace({
  view,
  onNavigate,
}: {
  view: View
  onNavigate: (view: View) => void
}) {
  const [directory, setDirectory] = useState(members)
  const [attendance, setAttendance] = useState(checkIns)
  const [session, setSession] = useState('wednesday-16')
  const [periodIndex, setPeriodIndex] = useState(0)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const [drawer, setDrawer] = useState(false)
  const [dark, setDark] = useState(false)
  const [read, setRead] = useState(false)
  const [logo, setLogo] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [logoError, setLogoError] = useState('')
  const [toast, setToast] = useState('')
  const period = periods[periodIndex]

  useEffect(() => {
    const shortcuts = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOverlay({ name: 'search' })
      }
      if (event.key === 'Escape') setDrawer(false)
    }
    document.addEventListener('keydown', shortcuts)
    return () => document.removeEventListener('keydown', shortcuts)
  }, [])

  useEffect(() => {
    if (!logo) {
      setLogoPreview('')
      return
    }
    const url = URL.createObjectURL(logo)
    setLogoPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [logo])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 3800)
    return () => window.clearTimeout(timeout)
  }, [toast])

  function open(name: PanelName, id?: string) {
    setDrawer(false)
    setOverlay({ name, id })
  }
  function close() {
    setOverlay(null)
  }
  function downloadOverview() {
    downloadCsv(
      `steward-overview-${period.label.toLowerCase().replace(' ', '-')}`,
      [
        ['Steward demonstration report', period.label],
        ['Snapshot date', period.asOf],
        ['Metric', 'Value'],
        [
          'Total members',
          period.totalMembers +
            (periodIndex === 0 ? directory.length - members.length : 0),
        ],
        ['New visitors', period.visitors],
        ['Average attendance', period.average],
        ['Monthly attendance', period.monthlyAttendance],
        ...financeRows(period),
      ],
    )
    setToast('Overview CSV export started.')
  }

  function downloadDirectory(records: Member[]) {
    downloadCsv('steward-demo-directory', [
      [
        'Member ID',
        'Name',
        'Email',
        'Phone',
        'Department',
        'Status',
        'Baptized',
        'Household',
        'Joined',
      ],
      ...records.map((member) => [
        member.id,
        member.name,
        member.email,
        member.phone,
        member.department,
        member.status,
        member.baptized ? 'Yes' : 'No',
        member.family,
        member.joined,
      ]),
    ])
    setToast('Directory CSV export started.')
  }

  function uploadLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    if (
      !['image/png', 'image/jpeg', 'image/webp'].includes(file.type) ||
      file.size > 2 * 1024 * 1024
    ) {
      setLogoError('Choose a PNG, JPG, or WebP image no larger than 2 MB.')
      event.target.value = ''
      return
    }
    setLogoError('')
    setLogo(file)
    setToast('Logo preview updated.')
  }

  function saveMember(draft: Omit<Member, 'id' | 'joined' | 'color'>) {
    const existing = directory.find((member) => member.id === overlay?.id)
    const id = existing?.id ?? `NH-${1285 + directory.length - members.length}`
    const entry = {
      ...draft,
      id,
      joined: existing?.joined ?? demoToday,
      color: existing?.color ?? 'sky',
    }
    setDirectory((current) =>
      existing
        ? current.map((member) => (member.id === id ? entry : member))
        : [entry, ...current],
    )
    setToast(
      existing
        ? 'Member record updated.'
        : 'Member added to the demo directory.',
    )
    open('member', id)
  }

  function saveCheckIn(record: Omit<CheckIn, 'id'>) {
    setAttendance((current) => [
      { ...record, id: `local-${current.length}` },
      ...current,
    ])
    setSession(record.sessionId)
    onNavigate('attendance')
    close()
    setToast(`${record.name} checked in.`)
  }

  const pageLink = (next: View, Icon: typeof Users) => (
    <Link
      to="/"
      search={{ view: next === 'dashboard' ? undefined : next }}
      className={`nav-item ${view === next ? 'is-active' : ''}`}
      aria-current={view === next ? 'page' : undefined}
      activeOptions={{
        exact: true,
        includeSearch: true,
        explicitUndefined: true,
      }}
      onClick={() => setDrawer(false)}
    >
      <Icon size={18} /> {pageNames[next]}
    </Link>
  )
  const navButton = (name: PanelName, label: string, Icon: typeof Users) => (
    <button type="button" className="nav-item" onClick={() => open(name)}>
      <Icon size={18} /> {label}
    </button>
  )
  const churchMark = (
    <img src={logoPreview || '/favicon.svg'} alt="" className="church-mark" />
  )

  function renderOverlay() {
    if (!overlay) return null
    let title: string
    let description: string | undefined
    let content: ReactNode
    switch (overlay.name) {
      case 'member': {
        const member = directory.find((item) => item.id === overlay.id)
        if (!member) return null
        title = 'Member profile'
        content = (
          <MemberProfile
            member={member}
            attendance={attendance}
            onEdit={() => open('editMember', member.id)}
          />
        )
        break
      }
      case 'editMember': {
        const member = directory.find((item) => item.id === overlay.id)
        title = member ? 'Edit member' : 'Add a member'
        description =
          'Use fictional details here. Changes stay in this demo until you reload.'
        content = (
          <MemberForm
            member={member}
            onSave={saveMember}
            onCancel={() => (member ? open('member', member.id) : close())}
          />
        )
        break
      }
      case 'checkIn':
        title = 'Record a check-in'
        description =
          'Select a service and check in a sample member or visitor.'
        content = (
          <CheckInForm
            records={attendance}
            members={directory}
            initialSession={session}
            onSave={saveCheckIn}
            onCancel={close}
          />
        )
        break
      case 'search':
        title = 'Search workspace'
        description = 'Find sample members and upcoming events.'
        content = <WorkspaceSearch directory={directory} onOpen={open} />
        break
      case 'calendar':
        title = 'Church calendar'
        description = 'Upcoming schedule · December 2026'
        content = (
          <div className="dialog-event-list">
            {events.map((event) => (
              <button
                type="button"
                key={event.id}
                className="event-row"
                onClick={() => open('event', event.id)}
              >
                <DateTile date={event.date} />
                <span className="event-info">
                  <strong>{event.title}</strong>
                  <span>
                    {formatDate(event.date)} · {event.time} · {event.location}
                  </span>
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        )
        break
      case 'event': {
        const event = events.find((item) => item.id === overlay.id)
        if (!event) return null
        title = event.title
        description = `${event.category} · ${formatDate(event.date)}`
        content = (
          <>
            <div className="event-detail">
              <DateTile date={event.date} />
              <div>
                <strong>{event.time}</strong>
                <span>{event.location}</span>
              </div>
            </div>
            <p className="dialog-copy">{event.description}</p>
            <div className="modal-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => open('calendar')}
              >
                Back to calendar
              </button>
            </div>
          </>
        )
        break
      }
      case 'finance':
        title = 'Financial summary'
        description = `${period.label} · Demonstration amounts in USD`
        content = (
          <>
            <dl className="report-rows">
              {financeRows(period).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{formatMoney(Number(value))}</dd>
                </div>
              ))}
            </dl>
            <p className="field-note">
              Transaction entry, receipts, and annual statements are not part of
              this demo.
            </p>
            <div className="modal-actions">
              <button
                className="button button-primary"
                type="button"
                onClick={() => {
                  downloadCsv(
                    `steward-finances-${period.short.toLowerCase()}-2026`,
                    [['Category', 'USD'], ...financeRows(period)],
                  )
                  setToast('Financial summary CSV export started.')
                }}
              >
                <Download size={16} /> Download CSV
              </button>
            </div>
          </>
        )
        break
      case 'visitors':
        title = 'Visitor follow-up'
        description = 'A sample of the people on the follow-up list.'
        content = (
          <>
            <div className="detail-list">
              {visitors.map((visitor) => (
                <div key={visitor.name}>
                  <strong>{visitor.name}</strong>
                  <span>
                    {visitor.visits} {visitor.visits === 1 ? 'visit' : 'visits'}{' '}
                    · Assigned to {visitor.officer} · {visitor.status}
                  </span>
                </div>
              ))}
            </div>
            <p className="field-note">
              Visitor registration, notes, and conversion are planned for the
              people and attendance milestone.
            </p>
          </>
        )
        break
      case 'messaging':
        title = 'Messaging preview'
        description = 'See how Steward can support thoughtful communication.'
        content = (
          <>
            <div className="message-example">
              <span className="eyebrow">VISITOR FOLLOW-UP</span>
              <p>
                Hi Hannah, thank you for visiting New Hope! It was a joy to
                worship with you. Let us know if you have any questions about
                getting connected.
              </p>
            </div>
            <p className="field-note">
              This is a sample template. SMS and WhatsApp delivery, consent
              tracking, and message history are not connected.
            </p>
          </>
        )
        break
      case 'reports':
        title = 'Reports'
        description = 'Download sample data as a CSV.'
        content = (
          <div className="dialog-event-list">
            <button
              className="event-row"
              type="button"
              onClick={downloadOverview}
            >
              <span className="metric-icon tone-honey">
                <Download size={17} />
              </span>
              <span className="event-info">
                <strong>Monthly overview</strong>
                <span>
                  {period.label} · Membership, attendance, and finance
                </span>
              </span>
              <ArrowRight size={16} />
            </button>
            <button
              className="event-row"
              type="button"
              onClick={() => downloadDirectory(directory)}
            >
              <span className="metric-icon tone-sky">
                <Users size={17} />
              </span>
              <span className="event-info">
                <strong>Member directory</strong>
                <span>
                  {formatCount(directory.length)} sample member records
                </span>
              </span>
              <ArrowRight size={16} />
            </button>
          </div>
        )
        break
      case 'notifications':
        title = 'Notifications'
        description = read
          ? 'You’re all caught up.'
          : 'Two updates for your workspace.'
        content = (
          <>
            <div className="dialog-event-list">
              {notifications.map(
                ({
                  title: label,
                  description: note,
                  icon: Icon,
                  panel,
                  id,
                }) => (
                  <button
                    className="event-row"
                    type="button"
                    key={label}
                    onClick={() => open(panel, id)}
                  >
                    <span className="metric-icon tone-honey">
                      <Icon size={17} />
                    </span>
                    <span className="event-info">
                      <strong>{label}</strong>
                      <span>{note}</span>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                ),
              )}
            </div>
            {!read && (
              <div className="modal-actions">
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => setRead(true)}
                >
                  <Check size={17} /> Mark all read
                </button>
              </div>
            )}
          </>
        )
        break
      case 'settings':
        title = 'Workspace settings'
        description =
          'Customize this browser session. Settings reset on reload.'
        content = (
          <>
            <div className="setting-row">
              <div>
                <strong>Appearance</strong>
                <p>Choose how Steward looks.</p>
              </div>
              <button
                className="button button-outline"
                type="button"
                onClick={() => setDark(!dark)}
              >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
                {dark ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
            <div className="setting-row">
              <div>
                <strong>Church logo</strong>
                <p>PNG, JPG, or WebP · Up to 2 MB</p>
              </div>
              <label className="button button-outline upload-button">
                <ImagePlus size={16} /> Preview logo
                <input
                  type="file"
                  aria-label="Preview church logo"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={uploadLogo}
                />
              </label>
            </div>
            {logoError && (
              <p className="form-error" role="alert">
                {logoError}
              </p>
            )}
            {logo && (
              <div className="modal-actions">
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setLogo(null)
                    setLogoError('')
                  }}
                >
                  Restore default logo
                </button>
              </div>
            )}
          </>
        )
        break
      case 'help':
        title = 'About this workspace'
        description = 'Steward · New Hope Community Church'
        content = (
          <>
            <p className="dialog-copy">
              Explore the dashboard, add or edit a sample member, and check a
              member or visitor into a service. You can also view the event
              schedule and download CSV reports.
            </p>
            <p className="field-note">
              All names, contact information, and financial figures are
              fictional. Data changes reset on reload. Do not enter real member
              or financial information.
            </p>
          </>
        )
        break
    }
    return (
      <Modal
        key={`${overlay.name}:${overlay.id ?? ''}`}
        title={title}
        description={description}
        onClose={close}
      >
        {content}
      </Modal>
    )
  }

  return (
    <div className="workspace" data-theme={dark ? 'dark' : 'light'}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {drawer && (
        <button
          type="button"
          className="drawer-scrim"
          aria-label="Close navigation"
          onClick={() => setDrawer(false)}
        />
      )}
      <aside
        className={`sidebar ${drawer ? 'drawer-open' : ''}`}
        aria-label="Workspace sidebar"
      >
        <Link
          to="/"
          search={{ view: undefined }}
          className="brand"
          onClick={() => setDrawer(false)}
        >
          {churchMark}
          <span>
            <strong>Steward</strong>
            <small>CHURCH MANAGEMENT</small>
          </span>
        </Link>
        <button
          type="button"
          className="icon-button drawer-close"
          aria-label="Close navigation"
          onClick={() => setDrawer(false)}
        >
          <X size={20} />
        </button>
        <nav
          id="workspace-navigation"
          className="sidebar-nav"
          aria-label="Workspace"
        >
          <p className="nav-label">WORKSPACE</p>
          {pageLink('dashboard', LayoutDashboard)}
          {pageLink('members', Users)}
          {navButton('visitors', 'Visitors', UserRoundPlus)}
          {pageLink('attendance', ClipboardCheck)}
          <p className="nav-label">OPERATIONS</p>
          {navButton('finance', 'Finance', HandHeart)}
          {navButton('calendar', 'Events', CalendarDays)}
          {navButton('messaging', 'Messaging', MessagesSquare)}
          {navButton('reports', 'Reports', ChartNoAxesCombined)}
          <p className="nav-label">PREFERENCES</p>
          {navButton('settings', 'Settings', Settings)}
          {navButton('help', 'Help & Guide', CircleHelp)}
        </nav>
        <button
          type="button"
          className="workspace-switch"
          onClick={() => open('settings')}
        >
          <span className="workspace-monogram" aria-hidden="true">
            NH
          </span>
          <span>
            <strong>New Hope Community</strong>
            <small>Demo workspace</small>
          </span>
          <ChevronsUpDown size={15} />
        </button>
      </aside>

      <div className="workspace-body">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-button menu-button"
              type="button"
              aria-expanded={drawer}
              aria-controls="workspace-navigation"
              aria-label="Open navigation"
              onClick={() => setDrawer(!drawer)}
            >
              <Menu size={21} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={14} />
            <strong>{pageNames[view]}</strong>
          </div>
          <div className="topbar-actions">
            <button
              className="top-search"
              type="button"
              aria-label="Search workspace"
              onClick={() => open('search')}
            >
              <Search size={17} />
              <span>Search anything…</span>
              <kbd>Ctrl K</kbd>
            </button>
            <div className="topbar-tools">
              <button
                type="button"
                className="icon-button theme-button"
                aria-label={
                  dark ? 'Switch to light mode' : 'Switch to dark mode'
                }
                onClick={() => setDark(!dark)}
              >
                {dark ? <Sun size={19} /> : <Moon size={19} />}
              </button>
              <button
                type="button"
                className="icon-button notification-button"
                aria-label={read ? 'Notifications' : 'Notifications, 2 unread'}
                onClick={() => open('notifications')}
              >
                <Bell size={19} />
                {!read && <i />}
              </button>
            </div>
            <button
              className="account-button"
              type="button"
              onClick={() => open('settings')}
              aria-label="Grace Mitchell, workspace settings"
            >
              <Avatar name="Grace Mitchell" />
              <span>
                <strong>Grace Mitchell</strong>
                <small>Administrator</small>
              </span>
            </button>
          </div>
        </header>

        <main className="workspace-main" id="main-content" tabIndex={-1}>
          {view === 'dashboard' && (
            <Dashboard
              periodIndex={periodIndex}
              setPeriod={setPeriodIndex}
              onExport={downloadOverview}
              onSchedule={() => open('calendar')}
              onEvent={(id) => open('event', id)}
              onAddMember={() => open('editMember')}
              onCheckIn={() => open('checkIn')}
              onFinance={() => open('finance')}
              memberDelta={directory.length - members.length}
            />
          )}
          {view === 'members' && (
            <Members
              records={directory}
              onAdd={() => open('editMember')}
              onOpen={(id) => open('member', id)}
              onExport={downloadDirectory}
            />
          )}
          {view === 'attendance' && (
            <Attendance
              records={attendance}
              members={directory}
              sessionId={session}
              setSession={setSession}
              onCheckIn={() => open('checkIn')}
            />
          )}
        </main>
      </div>
      {renderOverlay()}
      <div className="toast-region" role="status">
        {toast && (
          <div className="toast">
            <span className="toast-icon">
              <Check size={16} />
            </span>
            {toast}
            <button
              type="button"
              className="icon-button"
              aria-label="Dismiss message"
              onClick={() => setToast('')}
            >
              <X size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function WorkspaceSearch({
  directory,
  onOpen,
}: {
  directory: Member[]
  onOpen: (name: PanelName, id?: string) => void
}) {
  const [query, setQuery] = useState('')
  const memberResults = query.trim()
    ? directory.filter((member) => matchesMember(member, query)).slice(0, 5)
    : []
  const eventResults = query.trim()
    ? events.filter((event) =>
        `${event.title} ${event.location} ${event.category}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
    : []
  return (
    <div className="workspace-search">
      <SearchField
        autoFocus
        value={query}
        onChange={setQuery}
        label="Search people and events"
        placeholder="Search by name, ID, or event…"
      />
      {memberResults.length + eventResults.length ? (
        <div className="dialog-event-list">
          {memberResults.map((member) => (
            <button
              className="event-row"
              type="button"
              key={member.id}
              onClick={() => onOpen('member', member.id)}
            >
              <Avatar name={member.name} color={member.color} />
              <span className="event-info">
                <strong>{member.name}</strong>
                <span>{member.id} · Member</span>
              </span>
              <ChevronRight size={16} />
            </button>
          ))}
          {eventResults.map((event) => (
            <button
              className="event-row"
              type="button"
              key={event.id}
              onClick={() => onOpen('event', event.id)}
            >
              <DateTile date={event.date} />
              <span className="event-info">
                <strong>{event.title}</strong>
                <span>{event.location} · Event</span>
              </span>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
      ) : query.trim() ? (
        <EmptyState
          title="No matches"
          detail="Try a different member name, ID, or event title."
        />
      ) : (
        <p className="field-note search-note">
          <BookOpen size={15} /> Try “Olivia” or “Sunday Worship”.
        </p>
      )}
    </div>
  )
}
