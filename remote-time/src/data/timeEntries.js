import { reactive } from 'vue'

const initialEntries = [
  {
    id: 1,
    employeeId: 1,
    date: '2026-02-03',
    hours: 8,
    project: 'Internal Portal',
    description: 'Set up project scaffolding and routing',
    status: 'approved',
  },
  {
    id: 2,
    employeeId: 1,
    date: '2026-02-04',
    hours: 7.5,
    project: 'Internal Portal',
    description: 'Built employee directory components',
    status: 'approved',
  },
  {
    id: 3,
    employeeId: 1,
    date: '2026-02-05',
    hours: 6,
    project: 'Client Dashboard',
    description: 'Fixed chart rendering performance issues',
    status: 'approved',
  },
  {
    id: 4,
    employeeId: 1,
    date: '2026-02-05',
    hours: 2,
    project: 'Code Review',
    description: 'Reviewed pull requests for analytics team',
    status: 'pending',
  },
  {
    id: 5,
    employeeId: 1,
    date: '2026-02-06',
    hours: 8,
    project: 'Internal Portal',
    description: 'Implemented news feed and detail pages',
    status: 'pending',
  },
  {
    id: 6,
    employeeId: 1,
    date: '2026-02-07',
    hours: 4,
    project: 'Internal Portal',
    description: 'Time tracking module and polish',
    status: 'pending',
  },
]

export const timeEntries = reactive([...initialEntries])

let nextId = initialEntries.length + 1

export function addTimeEntry(entry) {
  timeEntries.push({
    ...entry,
    id: nextId++,
    employeeId: 1,
    status: 'pending',
  })
}

export function getEntriesForWeek(startDate) {
  const start = new Date(startDate)
  const end = new Date(start)
  end.setDate(end.getDate() + 4)

  return timeEntries.filter((e) => {
    const d = new Date(e.date)
    return d >= start && d <= end
  })
}

export function getWeekTotal(startDate) {
  return getEntriesForWeek(startDate).reduce((sum, e) => sum + e.hours, 0)
}

export const projects = [
  'Internal Portal',
  'Client Dashboard',
  'Code Review',
  'Bug Fixes',
  'Meetings',
  'Documentation',
]
