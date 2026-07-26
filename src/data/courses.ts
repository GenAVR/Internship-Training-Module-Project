import type { Course } from '../types'

export const courses: Course[] = [
  {
    id: 'basic-spreadsheet',
    title: 'Basic Spreadsheet Skills',
    department: 'Marketing & Shipping',
    description:
      'Learn essential spreadsheet tasks for campaign tracking, shipping manifests, and inventory summaries.',
    accent: 'cyan',
    modules: [
      {
        id: 'intro-cells',
        title: 'Cells & Labels',
        description: 'Enter labels and values in a simple shipping log.',
        hasQuiz: false,
      },
      {
        id: 'formatting-basics',
        title: 'Formatting Basics',
        description: 'Apply headers and organize marketing campaign columns.',
        hasQuiz: false,
      },
      {
        id: 'sum-formulas',
        title: 'SUM Formulas',
        description: 'Total shipment quantities and campaign spend using SUM.',
        hasQuiz: true,
        quiz: [
          {
            id: 'q1',
            prompt: 'Which formula totals values in cells B2 through B6?',
            options: ['=SUM(B2:B6)', '=AVERAGE(B2:B6)', '=TOTAL(B2:B6)', '=ADD(B2:B6)'],
            correctIndex: 0,
          },
        ],
      },
      {
        id: 'average-formulas',
        title: 'AVERAGE Formulas',
        description: 'Calculate average delivery times across shipping routes.',
        hasQuiz: false,
      },
      {
        id: 'mini-project',
        title: 'Mini Project: Weekly Report',
        description: 'Build a weekly marketing & shipping summary sheet.',
        hasQuiz: true,
        quiz: [
          {
            id: 'q1',
            prompt: 'To find the mean of D2:D8, you should use:',
            options: ['=AVERAGE(D2:D8)', '=SUM(D2:D8)', '=MEAN(D2:D8)', '=COUNT(D2:D8)'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },
  {
    id: 'shipping-docs',
    title: 'Shipping Documentation',
    department: 'Marketing & Shipping',
    description: 'Understand bills of lading, packing lists, and export forms. (Coming soon)',
    accent: 'purple',
    modules: [
      {
        id: 'doc-overview',
        title: 'Document Overview',
        description: 'Identify key shipping documents.',
        hasQuiz: false,
      },
      {
        id: 'packing-lists',
        title: 'Packing Lists',
        description: 'Create accurate packing list entries.',
        hasQuiz: false,
      },
    ],
  },
  {
    id: 'campaign-metrics',
    title: 'Campaign Metrics 101',
    department: 'Marketing & Shipping',
    description: 'Track impressions, CTR, and fulfillment KPIs. (Coming soon)',
    accent: 'orange',
    modules: [
      {
        id: 'kpi-basics',
        title: 'KPI Basics',
        description: 'Define core marketing metrics.',
        hasQuiz: false,
      },
      {
        id: 'reporting',
        title: 'Weekly Reporting',
        description: 'Summarize campaign performance.',
        hasQuiz: false,
      },
    ],
  },
]

export function getCourseById(id: string) {
  return courses.find((course) => course.id === id)
}

export function getModuleById(courseId: string, moduleId: string) {
  const course = getCourseById(courseId)
  return course?.modules.find((module) => module.id === moduleId)
}
