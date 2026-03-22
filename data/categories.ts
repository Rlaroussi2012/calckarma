import type { Category } from '@/types'

export const categories: Category[] = [
  {
    slug: 'financial-calculators',
    title: 'Financial Calculators',
    shortTitle: 'Finance',
    description:
      'Tools for mortgages, debt payoff, budgeting, savings, and compound growth. Make smarter financial decisions with clear, honest estimates.',
    icon: '🏦',
    color: 'brand',
    metaTitle: 'Financial Calculators — Mortgage, Debt, Budget & Savings | CalcKarma',
    metaDescription:
      'Free financial calculators for mortgage payments, debt payoff, compound interest, savings goals, and budgeting. Clear results with plain-English insights.',
  },
  {
    slug: 'salary-calculators',
    title: 'Salary Calculators',
    shortTitle: 'Salary',
    description:
      'Convert pay rates, calculate raises, estimate overtime, and understand your real income. Built for job seekers, employees, and employers.',
    icon: '💼',
    color: 'blue',
    metaTitle: 'Salary Calculators — Pay Rate, Raise & Overtime Tools | CalcKarma',
    metaDescription:
      'Free salary calculators. Convert salary to hourly, estimate raises, calculate overtime pay, and understand your compensation.',
  },
  {
    slug: 'math-calculators',
    title: 'Math Calculators',
    shortTitle: 'Math',
    description:
      'Percentage, ratio, and everyday math tools for quick, reliable calculations with no friction.',
    icon: '📐',
    color: 'violet',
    metaTitle: 'Math Calculators — Percentage, Ratio & More | CalcKarma',
    metaDescription:
      'Free math calculators. Percentage of a number, percent change, ratios, and more. Fast and accurate.',
  },
  {
    slug: 'health-calculators',
    title: 'Health Calculators',
    shortTitle: 'Health',
    description:
      'BMI, calorie estimates, and health metric tools for general wellness awareness. Always consult a professional for medical decisions.',
    icon: '❤️',
    color: 'rose',
    metaTitle: 'Health Calculators — BMI & Wellness Tools | CalcKarma',
    metaDescription:
      'Free health calculators for BMI, ideal weight, and wellness metrics. For informational use only.',
  },
]

export const categoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug)
