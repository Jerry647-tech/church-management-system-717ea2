import { describe, expect, it } from 'vitest'
import { checkIns, members, periods } from './demo'
import {
  financeRows,
  isDuplicateCheckIn,
  matchesMember,
  percentChange,
  toCsv,
} from './workspace'

describe('Steward workspace helpers', () => {
  it('derives giving totals and balances from the selected period', () => {
    expect(financeRows(periods[0]).slice(-3)).toEqual([
      ['Total income', 24580],
      ['Expenses', 16340],
      ['Net balance', 8240],
    ])
    expect(percentChange(10, 0)).toBeNull()
    expect(percentChange(8, 10)).toBe(-20)
  })

  it('matches names and IDs without case or surrounding spaces', () => {
    expect(matchesMember(members[0], ' NH-1284 ')).toBe(true)
    expect(matchesMember(members[0], 'bEnNeTt')).toBe(true)
    expect(matchesMember(members[0], 'unrelated')).toBe(false)
  })

  it('detects duplicate members and visitors per service only', () => {
    expect(
      isDuplicateCheckIn(checkIns, 'wednesday-16', 'Olivia B.', 'NH-1284'),
    ).toBe(true)
    expect(
      isDuplicateCheckIn(checkIns, 'wednesday-16', '  hAnNaH   Cole '),
    ).toBe(true)
    expect(isDuplicateCheckIn(checkIns, 'sunday-13', 'Hannah Cole')).toBe(false)
  })

  it('quotes special CSV characters and neutralizes leading formulas', () => {
    expect(
      toCsv([
        ['Doe, "Ruth"', ' =2+2', -15],
        ['+15550100', 'Normal'],
      ]),
    ).toBe('"Doe, ""Ruth""","\' =2+2","-15"\r\n"\'+15550100","Normal"')
  })
})
