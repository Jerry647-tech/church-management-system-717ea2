import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Pencil,
  Plus,
  UserCheck,
  UserRoundPlus,
  Users,
} from 'lucide-react'
import {
  departments,
  sessions,
  statuses,
  type CheckIn,
  type Member,
  type MemberStatus,
} from '../lib/demo'
import { formatDate, matchesMember } from '../lib/workspace'
import { Avatar, EmptyState, PageIntro, SearchField } from './ui'

const pageSize = 6

export function Members({
  records,
  onAdd,
  onOpen,
  onExport,
}: {
  records: Member[]
  onAdd: () => void
  onOpen: (id: string) => void
  onExport: (records: Member[]) => void
}) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [department, setDepartment] = useState('')
  const [page, setPage] = useState(1)
  const filtered = records.filter(
    (member) =>
      matchesMember(member, query) &&
      (!status || member.status === status) &&
      (!department || member.department === department),
  )
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pages)
  const start = (currentPage - 1) * pageSize

  return (
    <>
      <PageIntro
        eyebrow="PEOPLE"
        title="Members"
        description="Find and manage the people who call New Hope home."
        actions={
          <>
            <button
              type="button"
              className="button button-outline"
              disabled={!filtered.length}
              onClick={() => onExport(filtered)}
            >
              <Download size={16} /> Export directory
            </button>
            <button
              type="button"
              className="button button-primary"
              onClick={onAdd}
            >
              <Plus size={17} /> Add member
            </button>
          </>
        }
      />
      <div className="summary-strip">
        {[
          {
            label: 'Directory records',
            value: records.length,
            icon: Users,
            tone: 'sky',
          },
          {
            label: 'Active members',
            value: records.filter((member) => member.status === 'Active')
              .length,
            icon: UserCheck,
            tone: 'sage',
          },
          {
            label: 'New members',
            value: records.filter((member) => member.status === 'New member')
              .length,
            icon: UserRoundPlus,
            tone: 'honey',
          },
        ].map(({ label, value, icon: Icon, tone }) => (
          <div className="summary-stat panel" key={label}>
            <span className={`metric-icon tone-${tone}`}>
              <Icon size={19} />
            </span>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>
      <section className="panel directory-panel">
        <div className="panel-heading">
          <div>
            <h2>Member directory</h2>
            <p>A sample of congregation records for this workspace.</p>
          </div>
        </div>
        <div className="table-tools">
          <SearchField
            value={query}
            onChange={(value) => {
              setQuery(value)
              setPage(1)
            }}
            label="Search members"
            placeholder="Search by name, email, or ID…"
          />
          <select
            className="field-control"
            aria-label="Filter by status"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value)
              setPage(1)
            }}
          >
            <option value="">All statuses</option>
            {statuses.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <select
            className="field-control"
            aria-label="Filter by department"
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value)
              setPage(1)
            }}
          >
            <option value="">All departments</option>
            {departments.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        {filtered.length ? (
          <>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Member</th>
                    <th scope="col">Member ID</th>
                    <th scope="col">Department</th>
                    <th scope="col">Status</th>
                    <th scope="col">Joined</th>
                    <th scope="col">
                      <span className="sr-only">Open profile</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.slice(start, start + pageSize).map((member) => (
                    <tr key={member.id}>
                      <td>
                        <button
                          className="table-person"
                          type="button"
                          onClick={() => onOpen(member.id)}
                        >
                          <Avatar name={member.name} color={member.color} />
                          <span>
                            <strong>{member.name}</strong>
                            <span>{member.email}</span>
                          </span>
                        </button>
                      </td>
                      <td>
                        <span className="id-text">{member.id}</span>
                      </td>
                      <td>{member.department || '—'}</td>
                      <td>
                        <MemberPill status={member.status} />
                      </td>
                      <td>{formatDate(member.joined)}</td>
                      <td>
                        <button
                          className="icon-button"
                          type="button"
                          aria-label={`Open profile for ${member.name}`}
                          onClick={() => onOpen(member.id)}
                        >
                          <ChevronRight size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>
                Showing {start + 1}–
                {Math.min(start + pageSize, filtered.length)} of{' '}
                {filtered.length} records
              </span>
              <div className="pagination">
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Previous page"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(currentPage - 1)}
                >
                  <ChevronLeft size={17} />
                </button>
                <span>
                  {currentPage} / {pages}
                </span>
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Next page"
                  disabled={currentPage >= pages}
                  onClick={() => setPage(currentPage + 1)}
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            title="No matching members"
            detail="Try a different search or clear the selected filters."
            action={
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setQuery('')
                  setStatus('')
                  setDepartment('')
                  setPage(1)
                }}
              >
                Clear filters <ArrowRight size={15} />
              </button>
            }
          />
        )}
      </section>
      <p className="workspace-footnote">
        Demo directory · Changes reset when you reload the workspace.
      </p>
    </>
  )
}

function MemberPill({ status }: { status: MemberStatus }) {
  return (
    <span
      className={`status-pill ${status === 'Active' ? 'tone-sage' : status === 'New member' ? 'tone-honey' : 'tone-muted'}`}
    >
      <i />
      {status}
    </span>
  )
}

type MemberDraft = Omit<Member, 'id' | 'joined' | 'color'>

export function MemberForm({
  member,
  onSave,
  onCancel,
}: {
  member?: Member
  onSave: (draft: MemberDraft) => void
  onCancel: () => void
}) {
  const [error, setError] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fields = (key: string) => String(form.get(key) ?? '').trim()
    const name = fields('name')
    const status = statuses.find((option) => option === fields('status'))
    if (name.length < 2 || !status) {
      setError('Enter a full name and select a membership status.')
      return
    }
    onSave({
      name,
      email: fields('email'),
      phone: fields('phone'),
      department: fields('department'),
      status,
      family: fields('family'),
      baptized: form.has('baptized'),
    })
  }

  return (
    <form className="modal-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="form-field form-wide">
          Full name{' '}
          <input
            className="field-control"
            name="name"
            defaultValue={member?.name}
            required
            maxLength={80}
            placeholder="e.g. Ruth Campbell"
          />
        </label>
        <label className="form-field">
          Email{' '}
          <input
            className="field-control"
            name="email"
            type="email"
            defaultValue={member?.email}
            maxLength={100}
            placeholder="name@example.com"
          />
        </label>
        <label className="form-field">
          Phone{' '}
          <input
            className="field-control"
            name="phone"
            type="tel"
            defaultValue={member?.phone}
            maxLength={30}
            placeholder="Phone number"
          />
        </label>
        <label className="form-field">
          Department{' '}
          <select
            className="field-control"
            name="department"
            defaultValue={member?.department ?? ''}
          >
            <option value="">Unassigned</option>
            {departments.map((department) => (
              <option key={department}>{department}</option>
            ))}
          </select>
        </label>
        <label className="form-field">
          Membership status{' '}
          <select
            className="field-control"
            name="status"
            defaultValue={member?.status ?? 'New member'}
          >
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="form-field form-wide">
          Family or household{' '}
          <input
            className="field-control"
            name="family"
            defaultValue={member?.family}
            maxLength={80}
            placeholder="Optional"
          />
        </label>
        <label className="checkbox-field form-wide">
          <input
            name="baptized"
            type="checkbox"
            defaultChecked={member?.baptized}
          />{' '}
          Baptism recorded
        </label>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="modal-actions">
        <button
          className="button button-outline"
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button className="button button-primary" type="submit">
          {member ? 'Save changes' : 'Add member'}
        </button>
      </div>
    </form>
  )
}

export function MemberProfile({
  member,
  attendance,
  onEdit,
}: {
  member: Member
  attendance: CheckIn[]
  onEdit: () => void
}) {
  const history = attendance
    .filter((checkIn) => checkIn.memberId === member.id)
    .flatMap((checkIn) => {
      const session = sessions.find((item) => item.id === checkIn.sessionId)
      return session ? [{ ...checkIn, session }] : []
    })
    .sort((first, second) =>
      second.session.date.localeCompare(first.session.date),
    )
  const details = [
    ['Email', member.email],
    ['Phone', member.phone],
    ['Department', member.department],
    ['Household', member.family],
    ['Baptism', member.baptized ? 'Recorded' : 'Not recorded'],
    ['Joined', formatDate(member.joined)],
  ]
  return (
    <>
      <div className="profile-identity">
        <Avatar name={member.name} color={member.color} />
        <div>
          <strong>{member.name}</strong>
          <span>{member.id}</span>
        </div>
        <MemberPill status={member.status} />
      </div>
      <dl className="profile-details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value || '—'}</dd>
          </div>
        ))}
      </dl>
      <div className="dialog-section">
        <h3>Attendance history</h3>
        {history.length ? (
          <div className="detail-list">
            {history.map(({ id, session, time }) => (
              <div key={id}>
                <strong>{session.title}</strong>
                <span>
                  {formatDate(session.date)} · {time}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="field-note">No check-ins in the demo attendance log.</p>
        )}
      </div>
      <div className="modal-actions">
        <button
          type="button"
          className="button button-primary"
          onClick={onEdit}
        >
          <Pencil size={15} /> Edit member
        </button>
      </div>
    </>
  )
}
