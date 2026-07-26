export interface RankingEntry {
  rank: number
  name: string
  department: string
  modulesCompleted: number
  points: number
  streak: number
}

export const sampleRankings: RankingEntry[] = [
  {
    rank: 1,
    name: 'Maria Santos',
    department: 'Marketing & Shipping',
    modulesCompleted: 12,
    points: 2450,
    streak: 14,
  },
  {
    rank: 2,
    name: 'Juan Dela Cruz',
    department: 'Shipping & Logistics',
    modulesCompleted: 11,
    points: 2280,
    streak: 9,
  },
  {
    rank: 3,
    name: 'Angela Reyes',
    department: 'Marketing',
    modulesCompleted: 10,
    points: 2105,
    streak: 11,
  },
  {
    rank: 4,
    name: 'Carlo Mendoza',
    department: 'Marketing & Shipping',
    modulesCompleted: 9,
    points: 1870,
    streak: 6,
  },
  {
    rank: 5,
    name: 'Patricia Lim',
    department: 'Export Docs',
    modulesCompleted: 8,
    points: 1640,
    streak: 4,
  },
  {
    rank: 6,
    name: 'Rafael Torres',
    department: 'Marketing & Shipping',
    modulesCompleted: 7,
    points: 1425,
    streak: 3,
  },
  {
    rank: 7,
    name: 'Hannah Go',
    department: 'Campaign Ops',
    modulesCompleted: 6,
    points: 1190,
    streak: 2,
  },
  {
    rank: 8,
    name: 'Leah Navarro',
    department: 'Exports Support',
    modulesCompleted: 6,
    points: 1160,
    streak: 5,
  },
  {
    rank: 9,
    name: 'Marco Velasco',
    department: 'Fulfillment',
    modulesCompleted: 5,
    points: 1095,
    streak: 1,
  },
]
