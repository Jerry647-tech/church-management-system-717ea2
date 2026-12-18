export type MemberStatus = 'Active' | 'Inactive' | 'New member'

export const departments = [
  'Worship',
  'Hospitality',
  'Youth Ministry',
  'Prayer Team',
  'Children’s Ministry',
  'Outreach',
] as const
export const statuses: MemberStatus[] = ['Active', 'Inactive', 'New member']

export type Member = {
  id: string
  name: string
  email: string
  phone: string
  department: string
  status: MemberStatus
  baptized: boolean
  family: string
  joined: string
  color: string
}

export const demoToday = '2026-12-18'

export const members: Member[] = [
  {
    id: 'NH-1284',
    name: 'Olivia Bennett',
    email: 'olivia.bennett@example.com',
    phone: '202-555-0101',
    department: 'Worship',
    status: 'Active',
    baptized: true,
    family: 'Bennett family',
    joined: '2026-12-13',
    color: 'lilac',
  },
  {
    id: 'NH-1283',
    name: 'Marcus Reed',
    email: 'marcus.reed@example.com',
    phone: '202-555-0102',
    department: 'Hospitality',
    status: 'Active',
    baptized: true,
    family: 'Reed family',
    joined: '2026-12-06',
    color: 'sage',
  },
  {
    id: 'NH-1282',
    name: 'Amelia Carter',
    email: 'amelia.carter@example.com',
    phone: '202-555-0103',
    department: 'Youth Ministry',
    status: 'New member',
    baptized: false,
    family: 'Carter family',
    joined: '2026-12-06',
    color: 'honey',
  },
  {
    id: 'NH-1281',
    name: 'Daniel Brooks',
    email: 'daniel.brooks@example.com',
    phone: '202-555-0104',
    department: 'Prayer Team',
    status: 'Active',
    baptized: true,
    family: 'Brooks family',
    joined: '2026-11-29',
    color: 'sky',
  },
  {
    id: 'NH-1280',
    name: 'Naomi Williams',
    email: 'naomi.williams@example.com',
    phone: '202-555-0105',
    department: 'Children’s Ministry',
    status: 'Active',
    baptized: true,
    family: 'Williams family',
    joined: '2026-11-22',
    color: 'rose',
  },
  {
    id: 'NH-1279',
    name: 'Jacob Evans',
    email: 'jacob.evans@example.com',
    phone: '202-555-0106',
    department: 'Outreach',
    status: 'Inactive',
    baptized: true,
    family: 'Evans family',
    joined: '2026-11-15',
    color: 'sky',
  },
  {
    id: 'NH-1278',
    name: 'Sarah Morgan',
    email: 'sarah.morgan@example.com',
    phone: '202-555-0107',
    department: 'Worship',
    status: 'Active',
    baptized: true,
    family: 'Morgan family',
    joined: '2026-11-08',
    color: 'lilac',
  },
  {
    id: 'NH-1277',
    name: 'Ethan James',
    email: 'ethan.james@example.com',
    phone: '202-555-0108',
    department: 'Youth Ministry',
    status: 'New member',
    baptized: false,
    family: 'James family',
    joined: '2026-11-01',
    color: 'sage',
  },
]

export const periods = [
  {
    label: 'December 2026',
    short: 'Dec',
    asOf: 'Dec 18, 2026',
    totalMembers: 1284,
    visitors: 48,
    average: 356,
    monthlyAttendance: 1424,
    giving: [16200, 5820, 2560],
    expenses: 16340,
    weeks: ['Dec 2', 'Dec 6', 'Dec 13', 'Dec 16'],
    attendance: [293, 368, 422, 341],
  },
  {
    label: 'November 2026',
    short: 'Nov',
    asOf: 'Nov 30, 2026',
    totalMembers: 1254,
    visitors: 42,
    average: 329,
    monthlyAttendance: 1645,
    giving: [15300, 5120, 2200],
    expenses: 15580,
    weeks: ['Nov 1', 'Nov 8', 'Nov 15', 'Nov 22', 'Nov 29'],
    attendance: [318, 304, 368, 367, 288],
  },
  {
    label: 'October 2026',
    short: 'Oct',
    asOf: 'Oct 31, 2026',
    totalMembers: 1233,
    visitors: 38,
    average: 316,
    monthlyAttendance: 1264,
    giving: [14450, 4880, 1980],
    expenses: 14880,
    weeks: ['Oct 4', 'Oct 11', 'Oct 18', 'Oct 25'],
    attendance: [262, 324, 346, 332],
  },
  {
    label: 'September 2026',
    short: 'Sep',
    asOf: 'Sep 30, 2026',
    totalMembers: 1217,
    visitors: 35,
    average: 302,
    monthlyAttendance: 1208,
    giving: [13520, 4580, 1790],
    expenses: 14110,
    weeks: ['Sep 6', 'Sep 13', 'Sep 20', 'Sep 27'],
    attendance: [267, 299, 314, 328],
  },
  {
    label: 'August 2026',
    short: 'Aug',
    asOf: 'Aug 31, 2026',
    totalMembers: 1202,
    visitors: 33,
    average: 285,
    monthlyAttendance: 1425,
    giving: [13200, 4120, 1660],
    expenses: 13200,
    weeks: ['Aug 2', 'Aug 9', 'Aug 16', 'Aug 23', 'Aug 30'],
    attendance: [261, 273, 299, 284, 308],
  },
  {
    label: 'July 2026',
    short: 'Jul',
    asOf: 'Jul 31, 2026',
    totalMembers: 1186,
    visitors: 30,
    average: 274,
    monthlyAttendance: 1096,
    giving: [12640, 3950, 1540],
    expenses: 12580,
    weeks: ['Jul 5', 'Jul 12', 'Jul 19', 'Jul 26'],
    attendance: [255, 259, 283, 299],
  },
]

export const givingCategories = ['Tithes', 'Offerings', 'Donations']

export const events = [
  {
    id: 'sunday',
    date: '2026-12-20',
    time: '9:00 AM',
    title: 'Sunday Worship Service',
    location: 'Main Sanctuary',
    category: 'Worship',
    description:
      'Gather for worship, a message from Pastor Daniel, and fellowship after the service.',
  },
  {
    id: 'carols',
    date: '2026-12-23',
    time: '6:30 PM',
    title: 'Christmas Carol Night',
    location: 'Main Sanctuary',
    category: 'Special event',
    description:
      'An evening of carols and readings led by the worship team. Families and guests are welcome.',
  },
  {
    id: 'outreach',
    date: '2026-12-26',
    time: '10:00 AM',
    title: 'Community Outreach',
    location: 'Fellowship Hall',
    category: 'Outreach',
    description:
      'Meet in the fellowship hall to assemble and distribute care packages with the outreach team.',
  },
  {
    id: 'watch',
    date: '2026-12-31',
    time: '9:00 PM',
    title: 'New Year’s Eve Prayer',
    location: 'Prayer Chapel',
    category: 'Prayer',
    description:
      'Close out the year with prayer, shared reflections, and thanksgiving.',
  },
]

export const visitors = [
  {
    name: 'Hannah Cole',
    visits: 1,
    officer: 'Grace Mitchell',
    status: 'Follow-up due',
  },
  {
    name: 'Isaiah Foster',
    visits: 2,
    officer: 'Marcus Reed',
    status: 'Contacted',
  },
  {
    name: 'Miriam Stone',
    visits: 1,
    officer: 'Naomi Williams',
    status: 'Follow-up due',
  },
]

export const sessions = [
  {
    id: 'wednesday-16',
    title: 'Midweek Prayer',
    date: '2026-12-16',
    time: '6:30 PM',
    location: 'Prayer Chapel',
    type: 'Weekday',
  },
  {
    id: 'sunday-13',
    title: 'Sunday Worship Service',
    date: '2026-12-13',
    time: '9:00 AM',
    location: 'Main Sanctuary',
    type: 'Sunday',
  },
  {
    id: 'youth-11',
    title: 'Youth Fellowship',
    date: '2026-12-11',
    time: '5:00 PM',
    location: 'Fellowship Hall',
    type: 'Department',
  },
]

export type CheckIn = {
  id: string
  sessionId: string
  memberId?: string
  name: string
  time: string
}

export const checkIns: CheckIn[] = [
  {
    id: 'sample-1',
    sessionId: 'wednesday-16',
    memberId: 'NH-1284',
    name: 'Olivia Bennett',
    time: '6:14 PM',
  },
  {
    id: 'sample-2',
    sessionId: 'wednesday-16',
    memberId: 'NH-1283',
    name: 'Marcus Reed',
    time: '6:21 PM',
  },
  {
    id: 'sample-3',
    sessionId: 'wednesday-16',
    name: 'Hannah Cole',
    time: '6:24 PM',
  },
  {
    id: 'sample-4',
    sessionId: 'sunday-13',
    memberId: 'NH-1284',
    name: 'Olivia Bennett',
    time: '8:44 AM',
  },
  {
    id: 'sample-5',
    sessionId: 'sunday-13',
    memberId: 'NH-1282',
    name: 'Amelia Carter',
    time: '8:49 AM',
  },
  {
    id: 'sample-6',
    sessionId: 'sunday-13',
    memberId: 'NH-1280',
    name: 'Naomi Williams',
    time: '8:53 AM',
  },
  {
    id: 'sample-7',
    sessionId: 'sunday-13',
    name: 'Isaiah Foster',
    time: '8:58 AM',
  },
  {
    id: 'sample-8',
    sessionId: 'youth-11',
    memberId: 'NH-1277',
    name: 'Ethan James',
    time: '4:50 PM',
  },
  {
    id: 'sample-9',
    sessionId: 'youth-11',
    memberId: 'NH-1282',
    name: 'Amelia Carter',
    time: '4:55 PM',
  },
]
