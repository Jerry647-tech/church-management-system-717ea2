import { useId, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  HandHeart,
  Plus,
  Table2,
  UserRoundPlus,
  Users,
  Wallet,
} from 'lucide-react'
import { events, givingCategories, periods } from '../lib/demo'
import {
  formatCount,
  formatDate,
  formatMoney,
  percentChange,
  total,
} from '../lib/workspace'
import { DateTile, Modal, PageIntro } from './ui'

type DashboardProps = {
  periodIndex: number
  setPeriod: (index: number) => void
  onExport: () => void
  onSchedule: () => void
  onEvent: (id: string) => void
  onAddMember: () => void
  onCheckIn: () => void
  onFinance: () => void
  memberDelta: number
}

export function Dashboard({
  periodIndex,
  setPeriod,
  onExport,
  onSchedule,
  onEvent,
  onAddMember,
  onCheckIn,
  onFinance,
  memberDelta,
}: DashboardProps) {
  const period = periods[periodIndex]
  const previous = periods[periodIndex + 1]
  const added = periodIndex === 0 ? memberDelta : 0
  const income = total(period.giving)
  const metrics = [
    {
      label: 'Total members',
      value: formatCount(period.totalMembers + added),
      change: previous
        ? percentChange(period.totalMembers + added, previous.totalMembers)
        : null,
      icon: Users,
      tone: 'sky',
    },
    {
      label: 'New visitors',
      value: formatCount(period.visitors),
      change: previous
        ? percentChange(period.visitors, previous.visitors)
        : null,
      icon: UserRoundPlus,
      tone: 'honey',
    },
    {
      label: 'Avg. weekly attendance',
      value: formatCount(period.average),
      change: previous ? percentChange(period.average, previous.average) : null,
      icon: ClipboardCheck,
      tone: 'sage',
    },
    {
      label: 'Total giving',
      value: formatMoney(income),
      change: previous ? percentChange(income, total(previous.giving)) : null,
      icon: HandHeart,
      tone: 'lilac',
    },
  ]

  return (
    <>
      <PageIntro
        eyebrow="CHURCH OVERVIEW"
        title="Dashboard"
        description="Here’s what’s happening at New Hope Community Church."
        actions={
          <>
            <label className="button button-outline period-select">
              <CalendarDays size={16} />
              <select
                value={periodIndex}
                onChange={(event) => setPeriod(Number(event.target.value))}
                aria-label="Reporting period"
              >
                {periods.map((option, index) => (
                  <option key={option.label} value={index}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </label>
            <button
              className="button button-primary"
              type="button"
              onClick={onExport}
            >
              <Download size={16} /> Export report
            </button>
          </>
        }
      />

      <section className="welcome-banner" aria-label="Welcome">
        <div className="welcome-copy">
          <p className="welcome-date">
            <span /> FRIDAY, DECEMBER 18, 2026
          </p>
          <h2>Good morning, Grace.</h2>
          <p>
            Here’s to another week of growing, serving, and worshiping together.
          </p>
          <button className="welcome-action" type="button" onClick={onSchedule}>
            View church schedule <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <dl className="metric-grid" aria-label="Key church metrics">
        {metrics.map(({ label, value, change, icon: Icon, tone }) => (
          <div className="metric-card" key={label}>
            <div className="metric-top">
              <dt>{label}</dt>
              <span className={`metric-icon tone-${tone}`}>
                <Icon size={19} aria-hidden="true" />
              </span>
            </div>
            <dd className="metric-value">{value}</dd>
            <dd className="metric-caption">
              {change === null ? (
                'No prior comparison'
              ) : (
                <>
                  <span className={`trend ${change < 0 ? 'trend-down' : ''}`}>
                    {change < 0 ? (
                      <ArrowDownRight size={12} />
                    ) : (
                      <ArrowUpRight size={12} />
                    )}
                    {`${change > 0 ? '+' : ''}${change.toFixed(1)}%`}
                  </span>{' '}
                  <span>vs. prior month</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="overview-grid">
        <AttendanceChart periodIndex={periodIndex} />
        <section className="panel events-panel">
          <div className="panel-heading">
            <div>
              <h2>Upcoming events</h2>
              <p>What’s next on the church calendar</p>
            </div>
            <span className="panel-icon">
              <CalendarDays size={18} aria-hidden="true" />
            </span>
          </div>
          <div className="event-list">
            {events.slice(0, 3).map((event) => (
              <button
                type="button"
                className="event-row"
                key={event.id}
                onClick={() => onEvent(event.id)}
              >
                <DateTile date={event.date} />
                <span className="event-info">
                  <strong>{event.title}</strong>
                  <span>
                    {event.time} <i /> {event.location}
                  </span>
                  <span className="sr-only">{formatDate(event.date)}</span>
                </span>
                <ChevronRight className="event-chevron" size={17} />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="panel-footer-link"
            onClick={onSchedule}
          >
            View full calendar <ArrowRight size={15} />
          </button>
        </section>

        <section className="panel finance-panel" id="giving-overview">
          <div className="panel-heading">
            <div>
              <h2>Giving overview</h2>
              <p>Income, expenses, and giving for {period.label}</p>
            </div>
            <button
              className="icon-button panel-icon"
              type="button"
              onClick={onFinance}
              aria-label="View financial summary"
            >
              <Wallet size={18} />
            </button>
          </div>
          <div className="finance-values">
            <div>
              <span>Total income</span>
              <strong>{formatMoney(income)}</strong>
            </div>
            <div>
              <span>Expenses</span>
              <strong>{formatMoney(period.expenses)}</strong>
            </div>
            <div>
              <span>Net balance</span>
              <strong>{formatMoney(income - period.expenses)}</strong>
            </div>
          </div>
          <div className="giving-bar" aria-hidden="true">
            {period.giving.map((amount, index) => (
              <span
                key={givingCategories[index]}
                style={{ flexGrow: amount }}
              />
            ))}
          </div>
          <ul className="giving-legend">
            {givingCategories.map((category, index) => (
              <li key={category}>
                <i />
                <div>
                  {category}
                  <strong>{formatMoney(period.giving[index])}</strong>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel quick-panel">
          <div className="panel-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Get right to the work that matters</p>
            </div>
            <span className="panel-icon">
              <Plus size={18} aria-hidden="true" />
            </span>
          </div>
          <div className="quick-list">
            {[
              {
                title: 'Add a member',
                note: 'Create a directory record',
                icon: UserRoundPlus,
                tone: 'sky',
                action: onAddMember,
              },
              {
                title: 'Record attendance',
                note: 'Check in members and guests',
                icon: ClipboardCheck,
                tone: 'sage',
                action: onCheckIn,
              },
              {
                title: 'Export a report',
                note: 'Download the selected month',
                icon: Download,
                tone: 'honey',
                action: onExport,
              },
            ].map(({ title, note, icon: Icon, tone, action }) => (
              <button
                type="button"
                className="event-row"
                key={title}
                onClick={action}
              >
                <span className={`metric-icon tone-${tone}`}>
                  <Icon size={17} />
                </span>
                <span className="event-info">
                  <strong>{title}</strong>
                  <span>{note}</span>
                </span>
                <ChevronRight className="event-chevron" size={17} />
              </button>
            ))}
          </div>
        </section>
      </div>
      <p className="workspace-footnote">
        Demonstration data · Reporting snapshot: {period.asOf}
      </p>
    </>
  )
}

function AttendanceChart({ periodIndex }: { periodIndex: number }) {
  const gradientId = useId()
  const [mode, setMode] = useState<'Weekly' | 'Monthly'>('Weekly')
  const [showData, setShowData] = useState(false)
  const period = periods[periodIndex]
  const comparison = periods[periodIndex + 1]
  const monthly = periods.slice(periodIndex, periodIndex + 6).reverse()
  const labels =
    mode === 'Weekly' ? period.weeks : monthly.map((month) => month.short)
  const values =
    mode === 'Weekly'
      ? period.attendance
      : monthly.map((month) => month.monthlyAttendance)
  const ticks =
    mode === 'Weekly' ? [450, 375, 300, 225, 150] : [2000, 1500, 1000, 500, 0]
  const chartLeft = 46
  const chartRight = 593
  const chartTop = 13
  const chartBottom = 149
  const coordinateX = (index: number) =>
    labels.length === 1
      ? (chartLeft + chartRight) / 2
      : chartLeft + (index / (labels.length - 1)) * (chartRight - chartLeft)
  const coordinateY = (value: number) =>
    chartBottom -
    ((value - ticks[4]) / (ticks[0] - ticks[4])) * (chartBottom - chartTop)
  const path = (points: number[]) =>
    points
      .map((point, index) => {
        const currentX = coordinateX(index)
        const currentY = coordinateY(point)
        if (index === 0) return `M ${currentX},${currentY}`
        const middle = (currentX + coordinateX(index - 1)) / 2
        return ` C ${middle},${coordinateY(points[index - 1])} ${middle},${currentY} ${currentX},${currentY}`
      })
      .join('')
  const priorValues =
    mode === 'Weekly'
      ? comparison?.attendance.slice(0, labels.length)
      : undefined
  const currentPath = path(values)
  const areaPath = `${currentPath} L ${coordinateX(values.length - 1)},${chartBottom} L ${coordinateX(0)},${chartBottom} Z`

  return (
    <section className="panel attendance-panel">
      <div className="panel-heading">
        <div>
          <h2>Attendance trends</h2>
          <p>See how your congregation is gathering</p>
        </div>
        <div
          className="segmented"
          role="group"
          aria-label="Attendance interval"
        >
          {(['Weekly', 'Monthly'] as const).map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={mode === option}
              onClick={() => setMode(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="chart-wrap">
        <svg
          viewBox="0 0 610 178"
          preserveAspectRatio="none"
          role="img"
          aria-label={`${mode} attendance chart. Use View attendance data for exact values.`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--chart-gold)"
                stopOpacity=".25"
              />
              <stop
                offset="100%"
                stopColor="var(--chart-gold)"
                stopOpacity=".015"
              />
            </linearGradient>
          </defs>
          {ticks.map((tick) => (
            <g key={tick}>
              <text x="0" y={coordinateY(tick) + 4}>
                {formatCount(tick)}
              </text>
              <path
                className="chart-gridline"
                d={`M ${chartLeft},${coordinateY(tick)} H ${chartRight}`}
              />
            </g>
          ))}
          {labels.map((label, index) => (
            <text
              key={label}
              x={coordinateX(index)}
              y="174"
              textAnchor={
                labels.length === 1
                  ? 'middle'
                  : index === 0
                    ? 'start'
                    : index === labels.length - 1
                      ? 'end'
                      : 'middle'
              }
            >
              {label}
            </text>
          ))}
          <path d={areaPath} fill={`url(#${gradientId})`} />
          {priorValues && (
            <path d={path(priorValues)} className="chart-prior" />
          )}
          <path d={currentPath} className="chart-current" />
          {values.map((value, index) => (
            <circle
              key={labels[index]}
              cx={coordinateX(index)}
              cy={coordinateY(value)}
              r={index === values.length - 1 ? '4.9' : '3.5'}
              className="chart-point"
            >
              <title>
                {labels[index]}: {formatCount(value)} check-ins
              </title>
            </circle>
          ))}
        </svg>
      </div>
      <div className="chart-footer">
        <div className="chart-legend">
          <span>
            <i />
            {mode === 'Weekly' ? 'Current period' : 'Monthly total'}
          </span>
          {priorValues && (
            <span>
              <i />
              Previous period
            </span>
          )}
        </div>
        <button
          className="text-button chart-data"
          type="button"
          onClick={() => setShowData(true)}
          aria-label="View attendance data"
        >
          <Table2 size={15} /> <span>View data</span>
        </button>
      </div>
      {showData && (
        <Modal
          title={`${mode} attendance`}
          description={
            mode === 'Weekly'
              ? `${period.label} snapshot`
              : `Monthly totals through ${period.label}`
          }
          onClose={() => setShowData(false)}
        >
          <div className="table-scroll">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th scope="col">
                    {mode === 'Weekly' ? 'Service date' : 'Month'}
                  </th>
                  <th scope="col">Check-ins</th>
                  {priorValues && <th scope="col">Prior period¹</th>}
                </tr>
              </thead>
              <tbody>
                {labels.map((label, index) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{formatCount(values[index])}</td>
                    {priorValues && (
                      <td>
                        {priorValues[index] === undefined
                          ? '—'
                          : formatCount(priorValues[index])}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {priorValues && (
            <p className="field-note">
              ¹ Comparison by service order in {comparison?.label}.
            </p>
          )}
        </Modal>
      )}
    </section>
  )
}
