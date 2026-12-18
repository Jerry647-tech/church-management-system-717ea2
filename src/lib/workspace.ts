import {
  givingCategories,
  type CheckIn,
  type Member,
  type periods,
} from './demo'

export const formatCount = new Intl.NumberFormat('en-US').format
const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})
export const formatDate = (value: string) =>
  dateFormat.format(new Date(`${value}T12:00:00Z`))
export const formatMoney = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
}).format
export const total = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0)
export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
export const percentChange = (current: number, previous: number) =>
  previous ? ((current - previous) / previous) * 100 : null

export function matchesMember(member: Member, query: string) {
  const filter = query.trim().toLowerCase()
  return [member.name, member.id, member.email, member.department].some(
    (value) => value.toLowerCase().includes(filter),
  )
}

export function isDuplicateCheckIn(
  records: CheckIn[],
  sessionId: string,
  name: string,
  memberId?: string,
) {
  const normalized = name.trim().replace(/\s+/g, ' ').toLowerCase()
  return records.some(
    (record) =>
      record.sessionId === sessionId &&
      (memberId
        ? record.memberId === memberId
        : !record.memberId &&
          record.name.trim().replace(/\s+/g, ' ').toLowerCase() === normalized),
  )
}

export function financeRows(
  period: (typeof periods)[number],
): (string | number)[][] {
  const income = total(period.giving)
  return [
    ...givingCategories.map((category, index) => [
      category,
      period.giving[index],
    ]),
    ['Total income', income],
    ['Expenses', period.expenses],
    ['Net balance', income - period.expenses],
  ]
}

export function toCsv(rows: (string | number)[][]) {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const text = String(cell)
          const safe =
            typeof cell === 'string' &&
            (/^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text))
              ? `'${text}`
              : text
          return `"${safe.replaceAll('"', '""')}"`
        })
        .join(','),
    )
    .join('\r\n')
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const url = URL.createObjectURL(
    new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }),
  )
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${name}.csv`
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
