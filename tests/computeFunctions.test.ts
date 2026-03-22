import { calculatorBySlug } from '../data/calculators'

// ─── Helpers ──────────────────────────────────────────────────────────────────
function compute(slug: string, inputs: Record<string, number | string>) {
  const calc = calculatorBySlug(slug)
  if (!calc) throw new Error(`Unknown calculator: ${slug}`)
  return calc.compute(inputs)
}

// ─── Mortgage Calculator ──────────────────────────────────────────────────────
describe('mortgage-calculator', () => {
  const base = { homePrice: 400000, downPayment: 80000, interestRate: 7, loanTerm: 30 }

  test('produces a positive monthly payment', () => {
    const result = compute('mortgage-calculator', base)
    expect(Number(result.monthlyPI)).toBeGreaterThan(0)
  })

  test('monthly payment increases with higher rate', () => {
    const low = compute('mortgage-calculator', { ...base, interestRate: 4 })
    const high = compute('mortgage-calculator', { ...base, interestRate: 8 })
    expect(Number(high.monthlyPI)).toBeGreaterThan(Number(low.monthlyPI))
  })

  test('total interest is positive', () => {
    const result = compute('mortgage-calculator', base)
    expect(Number(result.totalInterest)).toBeGreaterThan(0)
  })

  test('result contains insight and nextSlug', () => {
    const result = compute('mortgage-calculator', base)
    expect(result.insight).toBeTruthy()
    expect(result.nextSlug).toBeTruthy()
  })
})

// ─── Salary to Hourly ─────────────────────────────────────────────────────────
describe('salary-to-hourly-calculator', () => {
  test('$80,000 / 40hrs / 52wks = $38.46/hr', () => {
    const result = compute('salary-to-hourly-calculator', {
      annualSalary: 80000, hoursPerWeek: 40, weeksPerYear: 52,
    })
    expect(Number(result.hourlyRate)).toBeCloseTo(38.46, 1)
  })

  test('zero hours returns zero hourly rate', () => {
    const result = compute('salary-to-hourly-calculator', {
      annualSalary: 80000, hoursPerWeek: 0, weeksPerYear: 52,
    })
    expect(Number(result.hourlyRate)).toBe(0)
  })
})

// ─── Raise Calculator ─────────────────────────────────────────────────────────
describe('raise-calculator', () => {
  test('5% raise on $60,000 = $63,000', () => {
    const result = compute('raise-calculator', {
      currentSalary: 60000, raiseType: 'percent', raiseAmount: 5,
    })
    expect(Number(result.newSalary)).toBe(63000)
  })

  test('flat $5,000 raise on $60,000 = $65,000', () => {
    const result = compute('raise-calculator', {
      currentSalary: 60000, raiseType: 'flat', raiseAmount: 5000,
    })
    expect(Number(result.newSalary)).toBe(65000)
  })

  test('monthly increase = raise / 12', () => {
    const result = compute('raise-calculator', {
      currentSalary: 60000, raiseType: 'percent', raiseAmount: 10,
    })
    expect(Number(result.monthlyIncrease)).toBe(500)
  })
})

// ─── Percentage Calculator ────────────────────────────────────────────────────
describe('percentage-calculator', () => {
  test('25% of 200 = 50', () => {
    const result = compute('percentage-calculator', {
      calcType: 'ofNumber', valueA: 25, valueB: 200,
    })
    expect(Number(result.result)).toBeCloseTo(50)
  })

  test('50 is 25% of 200', () => {
    const result = compute('percentage-calculator', {
      calcType: 'whatPercent', valueA: 50, valueB: 200,
    })
    expect(Number(result.result)).toBeCloseTo(25)
  })

  test('percent change from 100 to 150 = 50%', () => {
    const result = compute('percentage-calculator', {
      calcType: 'change', valueA: 100, valueB: 150,
    })
    expect(Number(result.result)).toBeCloseTo(50)
  })

  test('percent change from 200 to 150 = -25%', () => {
    const result = compute('percentage-calculator', {
      calcType: 'change', valueA: 200, valueB: 150,
    })
    expect(Number(result.result)).toBeCloseTo(-25)
  })
})

// ─── BMI Calculator ───────────────────────────────────────────────────────────
describe('bmi-calculator', () => {
  test('imperial: 170lbs, 5ft10in → ~24.4 BMI', () => {
    const result = compute('bmi-calculator', {
      unit: 'imperial', weightLbs: 170, heightFt: 5, heightIn: 10,
    })
    expect(Number(result.bmi)).toBeGreaterThan(24)
    expect(Number(result.bmi)).toBeLessThan(25)
  })

  test('imperial 170/70 → Normal weight', () => {
    const result = compute('bmi-calculator', {
      unit: 'imperial', weightLbs: 170, heightFt: 5, heightIn: 10,
    })
    expect(result.category).toBe('Normal weight')
  })

  test('metric: 90kg, 170cm → Obese', () => {
    const result = compute('bmi-calculator', {
      unit: 'metric', weightKg: 90, heightCm: 160,
    })
    expect(result.category).toBe('Obese')
  })
})

// ─── Compound Interest ────────────────────────────────────────────────────────
describe('compound-interest-calculator', () => {
  test('interest earned > 0 for any positive rate', () => {
    const result = compute('compound-interest-calculator', {
      principal: 10000, monthlyContribution: 0, annualRate: 5, years: 10, compoundFrequency: 12,
    })
    expect(Number(result.interestEarned)).toBeGreaterThan(0)
  })

  test('final balance >= total contributions', () => {
    const result = compute('compound-interest-calculator', {
      principal: 10000, monthlyContribution: 200, annualRate: 7, years: 20, compoundFrequency: 12,
    })
    expect(Number(result.finalBalance)).toBeGreaterThan(Number(result.totalContributions))
  })
})

// ─── Debt-to-Income ───────────────────────────────────────────────────────────
describe('debt-to-income-calculator', () => {
  test('DTI = total debt / income × 100', () => {
    const result = compute('debt-to-income-calculator', {
      grossIncome: 8000,
      mortgage: 2000,
      carLoans: 400,
      studentLoans: 0,
      creditCards: 100,
      otherDebts: 0,
    })
    // 2500 / 8000 = 31.25%
    expect(Number(result.dti)).toBeCloseTo(31.3, 0)
  })

  test('DTI of 0 when no income provided', () => {
    const result = compute('debt-to-income-calculator', {
      grossIncome: 0, mortgage: 1000,
    })
    expect(Number(result.dti)).toBe(0)
  })
})

// ─── Credit Card Payoff ────────────────────────────────────────────────────────
describe('credit-card-payoff-calculator', () => {
  test('payoff months > 0 for valid input', () => {
    const result = compute('credit-card-payoff-calculator', {
      balance: 5000, apr: 20, monthlyPayment: 200,
    })
    expect(Number(result.payoffMonths)).toBeGreaterThan(0)
  })

  test('extra payment reduces payoff months', () => {
    const base = compute('credit-card-payoff-calculator', {
      balance: 5000, apr: 20, monthlyPayment: 200, extraPayment: 0,
    })
    const withExtra = compute('credit-card-payoff-calculator', {
      balance: 5000, apr: 20, monthlyPayment: 200, extraPayment: 100,
    })
    expect(Number(withExtra.payoffMonths)).toBeLessThan(Number(base.payoffMonths))
  })
})
