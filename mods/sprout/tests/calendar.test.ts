import { expect, test } from 'claude-code/testing'

import { isCalendarDue, parseCalendar } from '../hooks/data'

const NOW = Date.parse('2026-11-07T06:00:00Z')
const HOUR = 3_600_000

test('the calendar keeps the level and the number of contributions of each day, in the same order', async () => {
  const weeks = [
    {
      contributionDays: [
        { date: '2026-10-31', contributionLevel: 'NONE', contributionCount: 0 },
        { date: '2026-11-01', contributionLevel: 'FOURTH_QUARTILE', contributionCount: 41 },
      ],
    },
    { contributionDays: [{ date: '2026-11-02', contributionLevel: 'FIRST_QUARTILE', contributionCount: 3 }] },
  ]
  const reply = { data: { viewer: { contributionsCollection: { contributionCalendar: { totalContributions: 44, weeks } } } } }

  expect(parseCalendar(reply, NOW)).toEqual({ fetchedAt: NOW, total: 44, start: '2026-10-31', levels: '041', counts: [0, 41, 3] })
})

test('a calendar is fetched again after 6 hours, or at once when an older version saved it without counts', async () => {
  const saved = { fetchedAt: NOW, total: 44, start: '2026-10-31', levels: '041' }

  expect(isCalendarDue(saved, NOW + HOUR)).toBe(true)
  expect(isCalendarDue({ ...saved, counts: [0, 41, 3] }, NOW + HOUR)).toBe(false)
  expect(isCalendarDue({ ...saved, counts: [0, 41, 3] }, NOW + 6 * HOUR)).toBe(true)
})
