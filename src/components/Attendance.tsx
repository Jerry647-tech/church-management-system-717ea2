import { useState, type FormEvent } from 'react'
import {
  CalendarDays,
  ClipboardCheck,
  Plus,
  UserRoundPlus,
  Users,
} from 'lucide-react'
import { sessions, type CheckIn, type Member } from '../lib/demo'
import { formatDate, isDuplicateCheckIn, matchesMember } from '../lib/workspace'
import { Avatar, EmptyState, PageIntro, SearchField } from './ui'

export function Attendance({
  records,
  members,
  sessionId,
  setSession,
  onCheckIn,
}: {
  records: CheckIn[]
  members: Member[]
  sessionId: string
  setSession: (id: string) => void
  onCheckIn: () => void
}) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const current =
    sessions.find((session) => session.id === sessionId) ?? sessions[0]
  const checkIns = records.filter((record) => record.sessionId === current.id)
  const memberCount = checkIns.filter((record) => record.memberId).length
  const visible = checkIns
    .map((record) => ({
      ...record,
      name:
        members.find((member) => member.id === record.memberId)?.name ??
        record.name,
    }))
    .filter(
      (record) =>
        `${record.name} ${record.memberId ?? ''}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()) &&
        (!type || (type === 'member' ? record.memberId : !record.memberId)),
    )

  return (
    <>
      <PageIntro
        eyebrow="SERVICES & GATHERINGS"
        title="Attendance"
        description="Review service attendance and check in members or visitors."
        actions={
          <button
            className="button button-primary"
            type="button"
            onClick={onCheckIn}
          >
            <Plus size={17} /> New check-in
          </button>
        }
      />
      <div className="summary-strip">
        {[
          {
            label: 'Total check-ins',
            value: checkIns.length,
            icon: ClipboardCheck,
            tone: 'sky',
          },
          {
            label: 'Members present',
            value: memberCount,
            icon: Users,
            tone: 'sage',
          },
          {
            label: 'Visitors present',
            value: checkIns.length - memberCount,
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
        <div className="panel-heading attendance-log-heading">
          <div>
            <h2>Service check-ins</h2>
            <p>
              <CalendarDays size={14} /> {formatDate(current.date)} ·{' '}
              {current.time} · {current.location}
            </p>
          </div>
          <select
            className="field-control"
            aria-label="Select a service"
            value={current.id}
            onChange={(event) => {
              setSession(event.target.value)
              setQuery('')
              setType('')
            }}
          >
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                {session.title} · {formatDate(session.date)}
              </option>
            ))}
          </select>
        </div>
        <div className="table-tools">
          <SearchField
            value={query}
            onChange={setQuery}
            label="Search check-ins"
            placeholder="Search attendees…"
          />
          <select
            className="field-control"
            value={type}
            aria-label="Filter by attendee type"
            onChange={(event) => setType(event.target.value)}
          >
            <option value="">All attendees</option>
            <option value="member">Members</option>
            <option value="visitor">Visitors</option>
          </select>
        </div>
        {visible.length ? (
          <>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Attendee</th>
                    <th scope="col">Type</th>
                    <th scope="col">Time</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <div className="table-person">
                          <Avatar
                            name={record.name}
                            color={record.memberId ? 'sky' : 'honey'}
                          />
                          <span>
                            <strong>{record.name}</strong>
                            <span>{record.memberId ?? 'Guest'}</span>
                          </span>
                        </div>
                      </td>
                      <td>{record.memberId ? 'Member' : 'Visitor'}</td>
                      <td>{record.time}</td>
                      <td>
                        <span className="status-pill tone-sage">
                          <i />
                          Checked in
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              Showing {visible.length} of {checkIns.length} check-ins ·{' '}
              {current.type} gathering
            </div>
          </>
        ) : (
          <EmptyState
            title="No matching check-ins"
            detail="Clear your filters or add an attendee to this service."
            action={
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setQuery('')
                  setType('')
                }}
              >
                Clear filters
              </button>
            }
          />
        )}
      </section>
      <p className="workspace-footnote">
        Demo attendance log · Check-ins reset when you reload the workspace.
      </p>
    </>
  )
}

export function CheckInForm({
  records,
  members,
  initialSession,
  onSave,
  onCancel,
}: {
  records: CheckIn[]
  members: Member[]
  initialSession: string
  onSave: (record: Omit<CheckIn, 'id'>) => void
  onCancel: () => void
}) {
  const [sessionId, setSessionId] = useState(initialSession)
  const [type, setType] = useState<'member' | 'visitor'>('member')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')
  const [visitor, setVisitor] = useState('')
  const [error, setError] = useState('')
  const filtered = members.filter((member) => matchesMember(member, query))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const member =
      type === 'member'
        ? members.find((candidate) => candidate.id === selected)
        : undefined
    const name =
      member?.name ??
      (type === 'visitor' ? visitor.trim().replace(/\s+/g, ' ') : '')
    if (name.length < 2) {
      setError(
        type === 'member'
          ? 'Select a member to check in.'
          : 'Enter the visitor’s full name.',
      )
      return
    }
    if (isDuplicateCheckIn(records, sessionId, name, member?.id)) {
      setError(`${name} is already checked in for this service.`)
      return
    }
    onSave({
      sessionId,
      name,
      memberId: member?.id,
      time: new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date()),
    })
  }

  return (
    <form className="modal-form" onSubmit={submit}>
      <label className="form-field">
        Service{' '}
        <select
          className="field-control"
          value={sessionId}
          onChange={(event) => {
            setSessionId(event.target.value)
            setError('')
          }}
        >
          {sessions.map((session) => (
            <option key={session.id} value={session.id}>
              {session.title} · {formatDate(session.date)}
            </option>
          ))}
        </select>
      </label>
      <div
        className="segmented form-segment"
        role="group"
        aria-label="Attendee type"
      >
        <button
          type="button"
          aria-pressed={type === 'member'}
          onClick={() => {
            setType('member')
            setError('')
          }}
        >
          Member
        </button>
        <button
          type="button"
          aria-pressed={type === 'visitor'}
          onClick={() => {
            setType('visitor')
            setError('')
          }}
        >
          Visitor
        </button>
      </div>
      {type === 'member' ? (
        <>
          <SearchField
            value={query}
            onChange={(value) => {
              setQuery(value)
              setSelected('')
              setError('')
            }}
            label="Find a member for check-in"
            placeholder="Find a member by name or ID…"
          />
          <label className="form-field">
            Member{' '}
            <select
              className="field-control"
              value={selected}
              onChange={(event) => {
                setSelected(event.target.value)
                setError('')
              }}
            >
              <option value="">
                {filtered.length ? 'Select a member' : 'No matching members'}
              </option>
              {filtered.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} · {member.id}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : (
        <label className="form-field">
          Visitor name{' '}
          <input
            className="field-control"
            value={visitor}
            onChange={(event) => {
              setVisitor(event.target.value)
              setError('')
            }}
            maxLength={80}
            placeholder="Full name"
          />
        </label>
      )}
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
          <ClipboardCheck size={16} /> Record check-in
        </button>
      </div>
    </form>
  )
}
