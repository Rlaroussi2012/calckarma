import type { Calculator, ComputeResult } from '@/types'

// ─── Helpers ────────────────────────────────────────────────────────────────
const n = (v: number | string): number => Number(v) || 0

function fmt(v: number, format: string): string {
  if (format === 'currency') return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v)
  if (format === 'percentage') return `${v.toFixed(2)}%`
  return v.toLocaleString()
}

// ─── Registry ────────────────────────────────────────────────────────────────
export const calculators: Calculator[] = [
  // ── 1. MORTGAGE CALCULATOR ───────────────────────────────────────────────
  {
    slug: 'mortgage-calculator',
    category: 'financial-calculators',
    title: 'Mortgage Calculator',
    h1: 'Mortgage Payment Calculator',
    titleTag: 'Mortgage Calculator — Monthly Payment & Total Interest | CalcKarma',
    metaDescription:
      'Calculate your monthly mortgage payment, total interest paid, and amortization breakdown. Free, fast, and accurate.',
    intro:
      'Enter your loan details below to see your estimated monthly payment and total interest over the life of the loan.',
    keywords: ['mortgage calculator', 'monthly payment', 'home loan', 'amortization'],
    inputSchema: [
      { key: 'homePrice', label: 'Home Price', type: 'number', prefix: '$', placeholder: '400000', defaultValue: 400000, min: 0 },
      { key: 'downPayment', label: 'Down Payment', type: 'number', prefix: '$', placeholder: '80000', defaultValue: 80000, min: 0 },
      { key: 'interestRate', label: 'Annual Interest Rate', type: 'number', suffix: '%', placeholder: '7.0', defaultValue: 7.0, min: 0, max: 30, step: 0.1 },
      { key: 'loanTerm', label: 'Loan Term', type: 'select', defaultValue: 30, options: [{ label: '30 years', value: 30 }, { label: '20 years', value: 20 }, { label: '15 years', value: 15 }, { label: '10 years', value: 10 }] },
      { key: 'propertyTax', label: 'Annual Property Tax', type: 'number', prefix: '$', defaultValue: 4800, optional: true, helpText: 'Optional — included in monthly total' },
      { key: 'insurance', label: 'Annual Home Insurance', type: 'number', prefix: '$', defaultValue: 1200, optional: true, helpText: 'Optional — included in monthly total' },
    ],
    outputLabels: [
      { key: 'monthlyPI', label: 'Monthly P&I Payment', format: 'currency', primary: true },
      { key: 'monthlyTotal', label: 'Total Monthly (PITI)', format: 'currency' },
      { key: 'totalInterest', label: 'Total Interest Paid', format: 'currency' },
      { key: 'totalCost', label: 'Total Loan Cost', format: 'currency' },
      { key: 'loanAmount', label: 'Loan Amount', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const price = n(inputs.homePrice)
      const dp = n(inputs.downPayment)
      const rate = n(inputs.interestRate) / 100 / 12
      const term = n(inputs.loanTerm) * 12
      const tax = n(inputs.propertyTax || 0) / 12
      const ins = n(inputs.insurance || 0) / 12
      const loan = price - dp
      const monthlyPI = rate === 0 ? loan / term : (loan * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1)
      const totalInterest = monthlyPI * term - loan
      return {
        monthlyPI: Math.round(monthlyPI),
        monthlyTotal: Math.round(monthlyPI + tax + ins),
        totalInterest: Math.round(totalInterest),
        totalCost: Math.round(monthlyPI * term),
        loanAmount: Math.round(loan),
        insight: `You'll pay ${fmt(Math.round(totalInterest), 'currency')} in interest over ${n(inputs.loanTerm)} years. A 0.5% lower rate would save approximately ${fmt(Math.round(totalInterest * 0.07), 'currency')}.`,
        nextStep: 'See how extra payments could shorten your payoff timeline.',
        nextSlug: 'mortgage-payoff-calculator',
      }
    },
    assumptions: [
      'Fixed interest rate for the life of the loan',
      'Monthly compounding',
      'Property tax and insurance are estimates — actual amounts vary',
      'PMI not included — applies when down payment is under 20%',
    ],
    formula:
      'M = P × [r(1+r)ⁿ] / [(1+r)ⁿ – 1], where P = principal, r = monthly rate, n = total payments',
    sources: [{ label: 'Consumer Financial Protection Bureau — Mortgage Key Terms', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-an-amortization-schedule-en-1921/' }],
    relatedSlugs: ['mortgage-payoff-calculator', 'home-affordability-calculator', 'refinance-break-even-calculator', 'rent-vs-buy-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
    faq: [
      { question: 'What does PITI stand for?', answer: 'Principal, Interest, Taxes, and Insurance — the four components of a full monthly mortgage payment.' },
      { question: 'Is PMI included?', answer: 'No. PMI (Private Mortgage Insurance) applies when your down payment is less than 20% and typically costs 0.5–1.5% of the loan annually.' },
    ],
  },

  // ── 2. MORTGAGE PAYOFF CALCULATOR ────────────────────────────────────────
  {
    slug: 'mortgage-payoff-calculator',
    category: 'financial-calculators',
    title: 'Mortgage Payoff Calculator',
    h1: 'Early Mortgage Payoff Calculator',
    titleTag: 'Mortgage Payoff Calculator — Pay Off Early & Save Interest | CalcKarma',
    metaDescription: 'See how much interest you can save by making extra mortgage payments. Calculate your new payoff date instantly.',
    intro: 'Find out how extra monthly payments reduce your payoff date and total interest paid.',
    keywords: ['mortgage payoff', 'extra payment', 'pay off mortgage early', 'interest savings'],
    inputSchema: [
      { key: 'loanBalance', label: 'Current Loan Balance', type: 'number', prefix: '$', defaultValue: 320000 },
      { key: 'interestRate', label: 'Annual Interest Rate', type: 'number', suffix: '%', defaultValue: 7.0, step: 0.1 },
      { key: 'remainingMonths', label: 'Remaining Term (months)', type: 'number', defaultValue: 300 },
      { key: 'extraPayment', label: 'Extra Monthly Payment', type: 'number', prefix: '$', defaultValue: 200, helpText: 'How much extra you can pay each month' },
    ],
    outputLabels: [
      { key: 'interestSaved', label: 'Interest Saved', format: 'currency', primary: true },
      { key: 'monthsSaved', label: 'Months Saved', format: 'months' },
      { key: 'newPayoffMonths', label: 'New Payoff Term', format: 'months' },
      { key: 'totalInterestWithExtra', label: 'Total Interest (with extra)', format: 'currency' },
      { key: 'totalInterestWithout', label: 'Total Interest (without extra)', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const balance = n(inputs.loanBalance)
      const rate = n(inputs.interestRate) / 100 / 12
      const rem = n(inputs.remainingMonths)
      const extra = n(inputs.extraPayment)
      const normalPayment = rate === 0 ? balance / rem : (balance * rate * Math.pow(1 + rate, rem)) / (Math.pow(1 + rate, rem) - 1)
      const totalInterestWithout = normalPayment * rem - balance
      let bal = balance
      let months = 0
      let totalInterestWithExtra = 0
      while (bal > 0 && months < 600) {
        const interest = bal * rate
        totalInterestWithExtra += interest
        bal = bal + interest - normalPayment - extra
        months++
      }
      const interestSaved = totalInterestWithout - totalInterestWithExtra
      const monthsSaved = rem - months
      return {
        interestSaved: Math.round(interestSaved),
        monthsSaved,
        newPayoffMonths: months,
        totalInterestWithExtra: Math.round(Math.max(0, totalInterestWithExtra)),
        totalInterestWithout: Math.round(totalInterestWithout),
        insight: `${fmt(extra, 'currency')} extra per month saves you ${fmt(Math.round(interestSaved), 'currency')} in interest and pays off your loan ${Math.floor(monthsSaved / 12)} years ${monthsSaved % 12} months early.`,
        nextStep: 'Check if refinancing could save you even more.',
        nextSlug: 'refinance-break-even-calculator',
      }
    },
    assumptions: ['Fixed interest rate', 'Extra payment applied entirely to principal', 'No prepayment penalty'],
    formula: 'Iterative amortization: Bₙ = Bₙ₋₁ × (1 + r) – (P + extra), solved month by month',
    sources: [{ label: 'CFPB — Making Extra Mortgage Payments', url: 'https://www.consumerfinance.gov/' }],
    relatedSlugs: ['mortgage-calculator', 'refinance-break-even-calculator', 'debt-snowball-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 3. HOME AFFORDABILITY CALCULATOR ─────────────────────────────────────
  {
    slug: 'home-affordability-calculator',
    category: 'financial-calculators',
    title: 'Home Affordability Calculator',
    h1: 'How Much House Can I Afford?',
    titleTag: 'Home Affordability Calculator — How Much Can You Afford? | CalcKarma',
    metaDescription: 'Calculate how much home you can afford based on your income, debts, and down payment. Get a realistic purchase price estimate.',
    intro: 'Get a realistic estimate of your maximum home price based on income, existing debts, and down payment.',
    keywords: ['home affordability', 'how much house can I afford', 'home buying budget'],
    inputSchema: [
      { key: 'grossIncome', label: 'Annual Gross Income', type: 'number', prefix: '$', defaultValue: 90000 },
      { key: 'monthlyDebts', label: 'Monthly Debt Payments', type: 'number', prefix: '$', defaultValue: 500, helpText: 'Car loans, student loans, credit cards' },
      { key: 'downPayment', label: 'Down Payment', type: 'number', prefix: '$', defaultValue: 60000 },
      { key: 'interestRate', label: 'Annual Interest Rate', type: 'number', suffix: '%', defaultValue: 7.0, step: 0.1 },
      { key: 'loanTerm', label: 'Loan Term', type: 'select', defaultValue: 30, options: [{ label: '30 years', value: 30 }, { label: '15 years', value: 15 }] },
      { key: 'dtiLimit', label: 'DTI Limit', type: 'select', defaultValue: 43, options: [{ label: 'Conservative (36%)', value: 36 }, { label: 'Standard (43%)', value: 43 }, { label: 'Stretched (50%)', value: 50 }] },
    ],
    outputLabels: [
      { key: 'maxHomePrice', label: 'Maximum Home Price', format: 'currency', primary: true },
      { key: 'maxLoanAmount', label: 'Max Loan Amount', format: 'currency' },
      { key: 'maxMonthlyPayment', label: 'Max Monthly Payment (PITI est.)', format: 'currency' },
      { key: 'dtiUsed', label: 'DTI Limit Applied', format: 'percentage' },
    ],
    compute(inputs): ComputeResult {
      const income = n(inputs.grossIncome) / 12
      const debts = n(inputs.monthlyDebts)
      const dp = n(inputs.downPayment)
      const rate = n(inputs.interestRate) / 100 / 12
      const term = n(inputs.loanTerm) * 12
      const dti = n(inputs.dtiLimit) / 100
      const maxTotal = income * dti
      const maxPI = maxTotal - debts
      const maxLoan = maxPI > 0 ? (maxPI * (Math.pow(1 + rate, term) - 1)) / (rate * Math.pow(1 + rate, term)) : 0
      const maxHomePrice = maxLoan + dp
      return {
        maxHomePrice: Math.round(maxHomePrice),
        maxLoanAmount: Math.round(maxLoan),
        maxMonthlyPayment: Math.round(maxPI),
        dtiUsed: n(inputs.dtiLimit),
        insight: `Based on a ${n(inputs.dtiLimit)}% DTI, you could qualify for a loan up to ${fmt(Math.round(maxLoan), 'currency')}. A larger down payment or lower rate increases this significantly.`,
        nextStep: 'Calculate your exact monthly mortgage payment.',
        nextSlug: 'mortgage-calculator',
      }
    },
    assumptions: ['DTI includes only housing payment + existing debts', 'No PMI, tax, or insurance estimated in the DTI cap', 'Based on gross (pre-tax) income'],
    formula: 'Max Monthly PI = (Gross Monthly Income × DTI%) – Monthly Debts; Max Loan = Max PI × amortization factor',
    sources: [{ label: 'CFPB — Debt-to-Income Ratio', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/' }],
    relatedSlugs: ['mortgage-calculator', 'debt-to-income-calculator', 'rent-vs-buy-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 4. MORTGAGE INCOME CALCULATOR ────────────────────────────────────────
  {
    slug: 'mortgage-income-calculator',
    category: 'financial-calculators',
    title: 'Mortgage Income Calculator',
    h1: 'Income Needed for a Mortgage',
    titleTag: 'Mortgage Income Calculator — Income Required for a Home Loan | CalcKarma',
    metaDescription: 'Find out how much income you need to qualify for a mortgage. Enter your target home price and see the required annual salary.',
    intro: 'Find out what annual income is required to qualify for your target home price.',
    keywords: ['mortgage income', 'income to qualify for mortgage', 'salary needed for house'],
    inputSchema: [
      { key: 'homePrice', label: 'Target Home Price', type: 'number', prefix: '$', defaultValue: 400000 },
      { key: 'downPayment', label: 'Down Payment', type: 'number', prefix: '$', defaultValue: 80000 },
      { key: 'interestRate', label: 'Annual Interest Rate', type: 'number', suffix: '%', defaultValue: 7.0, step: 0.1 },
      { key: 'loanTerm', label: 'Loan Term', type: 'select', defaultValue: 30, options: [{ label: '30 years', value: 30 }, { label: '15 years', value: 15 }] },
      { key: 'monthlyDebts', label: 'Other Monthly Debts', type: 'number', prefix: '$', defaultValue: 300, helpText: 'Car loans, student loans, etc.' },
    ],
    outputLabels: [
      { key: 'incomeNeeded', label: 'Annual Income Needed', format: 'currency', primary: true },
      { key: 'monthlyIncomeNeeded', label: 'Monthly Income Needed', format: 'currency' },
      { key: 'monthlyPayment', label: 'Estimated Monthly Payment', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const price = n(inputs.homePrice)
      const dp = n(inputs.downPayment)
      const rate = n(inputs.interestRate) / 100 / 12
      const term = n(inputs.loanTerm) * 12
      const debts = n(inputs.monthlyDebts)
      const loan = price - dp
      const monthlyPI = rate === 0 ? loan / term : (loan * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1)
      const totalMonthly = monthlyPI + debts
      const monthlyIncomeNeeded = totalMonthly / 0.43
      const incomeNeeded = monthlyIncomeNeeded * 12
      return {
        incomeNeeded: Math.round(incomeNeeded),
        monthlyIncomeNeeded: Math.round(monthlyIncomeNeeded),
        monthlyPayment: Math.round(monthlyPI),
        insight: `To afford a ${fmt(price, 'currency')} home, you generally need at least ${fmt(Math.round(incomeNeeded), 'currency')} in annual gross income using the 43% DTI rule.`,
        nextStep: 'See the full mortgage payment breakdown.',
        nextSlug: 'mortgage-calculator',
      }
    },
    assumptions: ['Uses 43% DTI threshold', 'Does not include property tax or insurance', 'Based on gross income'],
    formula: 'Monthly Income Needed = (Monthly P&I + Other Debts) / 0.43',
    sources: [{ label: 'CFPB — Qualifying for a Mortgage', url: 'https://www.consumerfinance.gov/' }],
    relatedSlugs: ['mortgage-calculator', 'home-affordability-calculator', 'salary-to-hourly-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 5. REFINANCE BREAK-EVEN CALCULATOR ───────────────────────────────────
  {
    slug: 'refinance-break-even-calculator',
    category: 'financial-calculators',
    title: 'Refinance Break-Even Calculator',
    h1: 'Refinance Break-Even Calculator',
    titleTag: 'Refinance Break-Even Calculator — When Does Refinancing Pay Off? | CalcKarma',
    metaDescription: 'Calculate your refinance break-even point. See how many months until closing costs are recovered by your new lower payment.',
    intro: 'Determine how long it takes for your lower monthly payment to recover refinancing closing costs.',
    keywords: ['refinance break even', 'when to refinance', 'refinance calculator', 'closing costs'],
    inputSchema: [
      { key: 'currentPayment', label: 'Current Monthly Payment', type: 'number', prefix: '$', defaultValue: 2100 },
      { key: 'newPayment', label: 'New Monthly Payment', type: 'number', prefix: '$', defaultValue: 1850 },
      { key: 'closingCosts', label: 'Total Closing Costs', type: 'number', prefix: '$', defaultValue: 6000 },
    ],
    outputLabels: [
      { key: 'breakEvenMonths', label: 'Break-Even Point', format: 'months', primary: true },
      { key: 'monthlySavings', label: 'Monthly Savings', format: 'currency' },
      { key: 'fiveYearSavings', label: '5-Year Net Savings', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const savings = n(inputs.currentPayment) - n(inputs.newPayment)
      const breakEven = savings > 0 ? Math.ceil(n(inputs.closingCosts) / savings) : 9999
      const fiveYear = savings * 60 - n(inputs.closingCosts)
      return {
        breakEvenMonths: breakEven,
        monthlySavings: Math.round(savings),
        fiveYearSavings: Math.round(fiveYear),
        insight: savings <= 0
          ? 'Your new payment is not lower than your current payment. Refinancing may not be beneficial.'
          : `If you stay in the home more than ${breakEven} months, refinancing saves you money. Over 5 years that's ${fmt(Math.round(fiveYear), 'currency')} net.`,
        nextStep: 'See how extra payments could further reduce your total interest.',
        nextSlug: 'mortgage-payoff-calculator',
      }
    },
    assumptions: ['Closing costs paid upfront, not rolled into new loan', 'Monthly savings are fixed — does not account for rate changes', 'No tax deduction effect modeled'],
    formula: 'Break-Even Months = Total Closing Costs ÷ Monthly Savings',
    sources: [{ label: 'CFPB — Should You Refinance?', url: 'https://www.consumerfinance.gov/' }],
    relatedSlugs: ['mortgage-calculator', 'mortgage-payoff-calculator', 'home-affordability-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 6. RENT VS BUY CALCULATOR ─────────────────────────────────────────────
  {
    slug: 'rent-vs-buy-calculator',
    category: 'financial-calculators',
    title: 'Rent vs Buy Calculator',
    h1: 'Rent vs. Buy Calculator',
    titleTag: 'Rent vs Buy Calculator — Is Buying Better Than Renting? | CalcKarma',
    metaDescription: 'Compare the true costs of renting vs buying a home. See which option saves more money over your time horizon.',
    intro: 'Compare the total cost of renting versus buying over a specific time period.',
    keywords: ['rent vs buy', 'renting vs buying', 'is buying better than renting'],
    inputSchema: [
      { key: 'monthlyRent', label: 'Monthly Rent', type: 'number', prefix: '$', defaultValue: 2000 },
      { key: 'homePrice', label: 'Home Purchase Price', type: 'number', prefix: '$', defaultValue: 400000 },
      { key: 'downPayment', label: 'Down Payment', type: 'number', prefix: '$', defaultValue: 80000 },
      { key: 'interestRate', label: 'Mortgage Rate', type: 'number', suffix: '%', defaultValue: 7.0, step: 0.1 },
      { key: 'years', label: 'Years to Compare', type: 'select', defaultValue: 7, options: [{ label: '3 years', value: 3 }, { label: '5 years', value: 5 }, { label: '7 years', value: 7 }, { label: '10 years', value: 10 }] },
      { key: 'homeAppreciation', label: 'Annual Home Appreciation', type: 'number', suffix: '%', defaultValue: 3, step: 0.5, optional: true },
    ],
    outputLabels: [
      { key: 'buyTotalCost', label: 'Total Cost of Buying', format: 'currency', primary: true },
      { key: 'rentTotalCost', label: 'Total Cost of Renting', format: 'currency' },
      { key: 'difference', label: 'Net Difference', format: 'currency' },
      { key: 'homeValue', label: 'Projected Home Value', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const rent = n(inputs.monthlyRent)
      const price = n(inputs.homePrice)
      const dp = n(inputs.downPayment)
      const rate = n(inputs.interestRate) / 100 / 12
      const years = n(inputs.years)
      const months = years * 12
      const appRate = n(inputs.homeAppreciation || 3) / 100
      const loan = price - dp
      const monthlyPI = (loan * rate * Math.pow(1 + rate, 360)) / (Math.pow(1 + rate, 360) - 1)
      const maintenanceCost = price * 0.01 * years
      const propertyTaxCost = price * 0.012 * years
      const closingBuy = price * 0.03
      const homeValue = price * Math.pow(1 + appRate, years)
      const equityBuilt = homeValue - loan
      const buyGross = monthlyPI * months + maintenanceCost + propertyTaxCost + closingBuy
      const buyNet = buyGross - equityBuilt + dp
      const rentTotal = rent * months
      const diff = buyNet - rentTotal
      return {
        buyTotalCost: Math.round(buyNet),
        rentTotalCost: Math.round(rentTotal),
        difference: Math.round(Math.abs(diff)),
        homeValue: Math.round(homeValue),
        insight: diff > 0
          ? `Over ${years} years, renting could save approximately ${fmt(Math.round(diff), 'currency')} compared to buying — before factoring in lifestyle preferences.`
          : `Over ${years} years, buying could be ${fmt(Math.round(Math.abs(diff)), 'currency')} cheaper than renting once equity and appreciation are counted.`,
        nextStep: 'See exactly what a mortgage payment would look like.',
        nextSlug: 'mortgage-calculator',
      }
    },
    assumptions: ['1% annual maintenance cost', '1.2% annual property tax', '3% buying closing costs', 'Rent increases not modeled', 'Opportunity cost of down payment not modeled'],
    formula: 'Buy Net Cost = Total Mortgage Payments + Maintenance + Tax + Closing – Equity Built',
    sources: [{ label: 'NYT Rent vs Buy Interactive', url: 'https://www.nytimes.com/interactive/2014/upshot/buy-rent-calculator.html' }],
    relatedSlugs: ['mortgage-calculator', 'home-affordability-calculator', 'debt-to-income-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 7. CREDIT CARD PAYOFF ─────────────────────────────────────────────────
  {
    slug: 'credit-card-payoff-calculator',
    category: 'financial-calculators',
    title: 'Credit Card Payoff Calculator',
    h1: 'Credit Card Payoff Calculator',
    titleTag: 'Credit Card Payoff Calculator — Debt Free Date & Interest Saved | CalcKarma',
    metaDescription: 'See exactly when you\'ll pay off your credit card and how much interest you\'ll pay. Compare extra payment strategies.',
    intro: 'Enter your balance, interest rate, and monthly payment to see your debt-free date and total interest.',
    keywords: ['credit card payoff', 'credit card debt calculator', 'pay off credit card'],
    inputSchema: [
      { key: 'balance', label: 'Current Balance', type: 'number', prefix: '$', defaultValue: 8000 },
      { key: 'apr', label: 'Annual APR', type: 'number', suffix: '%', defaultValue: 22.99, step: 0.01 },
      { key: 'monthlyPayment', label: 'Monthly Payment', type: 'number', prefix: '$', defaultValue: 250 },
      { key: 'extraPayment', label: 'Additional Monthly Payment', type: 'number', prefix: '$', defaultValue: 0, optional: true },
    ],
    outputLabels: [
      { key: 'payoffMonths', label: 'Months to Pay Off', format: 'months', primary: true },
      { key: 'totalInterest', label: 'Total Interest Paid', format: 'currency' },
      { key: 'totalPaid', label: 'Total Amount Paid', format: 'currency' },
      { key: 'interestSavedByExtra', label: 'Interest Saved by Extra Payment', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const bal = n(inputs.balance)
      const apr = n(inputs.apr) / 100 / 12
      const pmt = n(inputs.monthlyPayment) + n(inputs.extraPayment || 0)
      const pmtBase = n(inputs.monthlyPayment)
      function calcPayoff(payment: number, rate: number, balance: number) {
        if (payment <= balance * rate) return { months: 9999, interest: 999999 }
        let b = balance, months = 0, interest = 0
        while (b > 0 && months < 600) {
          const i = b * rate; interest += i; b = b + i - payment; months++
        }
        return { months, interest: Math.max(0, interest) }
      }
      const withExtra = calcPayoff(pmt, apr, bal)
      const withoutExtra = calcPayoff(pmtBase, apr, bal)
      return {
        payoffMonths: withExtra.months,
        totalInterest: Math.round(withExtra.interest),
        totalPaid: Math.round(bal + withExtra.interest),
        interestSavedByExtra: Math.round(withoutExtra.interest - withExtra.interest),
        insight: `At ${fmt(pmt, 'currency')}/month, you'll be debt-free in ${withExtra.months} months and pay ${fmt(Math.round(withExtra.interest), 'currency')} in interest. Even $50 more per month could save hundreds.`,
        nextStep: 'See how a debt snowball could tackle multiple cards.',
        nextSlug: 'debt-snowball-calculator',
      }
    },
    assumptions: ['No new charges added to the card', 'APR is fixed', 'Minimum payment not automatically adjusted as balance falls'],
    formula: 'Iterative monthly: Balance = Balance × (1 + monthly rate) – Payment',
    sources: [{ label: 'CFPB — How to Pay Down Credit Card Debt', url: 'https://www.consumerfinance.gov/' }],
    relatedSlugs: ['debt-snowball-calculator', 'debt-avalanche-calculator', 'budget-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 8. DEBT SNOWBALL ──────────────────────────────────────────────────────
  {
    slug: 'debt-snowball-calculator',
    category: 'financial-calculators',
    title: 'Debt Snowball Calculator',
    h1: 'Debt Snowball Calculator',
    titleTag: 'Debt Snowball Calculator — Pay Off Debt Smallest Balance First | CalcKarma',
    metaDescription: 'Use the debt snowball method to pay off debt. See your payoff order, dates, and total interest with the smallest-balance-first strategy.',
    intro: 'The snowball method pays the smallest balance first for psychological momentum. Enter up to 4 debts.',
    keywords: ['debt snowball', 'snowball method', 'pay off debt', 'debt payoff calculator'],
    inputSchema: [
      { key: 'debt1Balance', label: 'Debt 1 Balance', type: 'number', prefix: '$', defaultValue: 2000 },
      { key: 'debt1Rate', label: 'Debt 1 APR', type: 'number', suffix: '%', defaultValue: 22 },
      { key: 'debt1MinPayment', label: 'Debt 1 Min Payment', type: 'number', prefix: '$', defaultValue: 50 },
      { key: 'debt2Balance', label: 'Debt 2 Balance', type: 'number', prefix: '$', defaultValue: 6000, optional: true },
      { key: 'debt2Rate', label: 'Debt 2 APR', type: 'number', suffix: '%', defaultValue: 18, optional: true },
      { key: 'debt2MinPayment', label: 'Debt 2 Min Payment', type: 'number', prefix: '$', defaultValue: 120, optional: true },
      { key: 'extraBudget', label: 'Extra Monthly Budget', type: 'number', prefix: '$', defaultValue: 100, helpText: 'Extra dollars thrown at debt each month' },
    ],
    outputLabels: [
      { key: 'totalMonths', label: 'Total Payoff Time', format: 'months', primary: true },
      { key: 'totalInterest', label: 'Total Interest Paid', format: 'currency' },
      { key: 'totalDebt', label: 'Total Debt', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      type Debt = { balance: number; rate: number; minPayment: number }
      const debts: Debt[] = [
        { balance: n(inputs.debt1Balance), rate: n(inputs.debt1Rate) / 100 / 12, minPayment: n(inputs.debt1MinPayment) },
      ]
      if (n(inputs.debt2Balance || 0) > 0) debts.push({ balance: n(inputs.debt2Balance), rate: n(inputs.debt2Rate || 18) / 100 / 12, minPayment: n(inputs.debt2MinPayment || 0) })
      debts.sort((a, b) => a.balance - b.balance)
      let extra = n(inputs.extraBudget)
      let months = 0, totalInterest = 0
      const bals = debts.map(d => d.balance)
      while (bals.some(b => b > 0) && months < 600) {
        let availableExtra = extra
        for (let i = 0; i < debts.length; i++) {
          if (bals[i] <= 0) { availableExtra += debts[i].minPayment; continue }
          const interest = bals[i] * debts[i].rate
          totalInterest += interest
          bals[i] += interest
          const payment = debts[i].minPayment + (i === debts.findIndex((_,j) => bals[j] > 0) ? availableExtra : 0)
          bals[i] = Math.max(0, bals[i] - payment)
        }
        months++
      }
      const totalDebt = debts.reduce((s, d) => s + d.balance, 0)
      return {
        totalMonths: months,
        totalInterest: Math.round(totalInterest),
        totalDebt: Math.round(totalDebt),
        insight: `Using the snowball method, you'll be debt-free in ${months} months and pay ${fmt(Math.round(totalInterest), 'currency')} in interest. The avalanche method may save more on interest.`,
        nextStep: 'Compare the debt avalanche method for maximum interest savings.',
        nextSlug: 'debt-avalanche-calculator',
      }
    },
    assumptions: ['Minimum payments held constant', 'Extra budget applied to smallest balance first', 'No new debt added'],
    formula: 'Each month: balance += balance × monthly rate; pay min on all, throw extra at smallest balance',
    sources: [{ label: 'NerdWallet — Debt Snowball vs Avalanche', url: 'https://www.nerdwallet.com/article/finance/debt-snowball-vs-debt-avalanche' }],
    relatedSlugs: ['debt-avalanche-calculator', 'credit-card-payoff-calculator', 'budget-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 9. DEBT AVALANCHE ─────────────────────────────────────────────────────
  {
    slug: 'debt-avalanche-calculator',
    category: 'financial-calculators',
    title: 'Debt Avalanche Calculator',
    h1: 'Debt Avalanche Calculator',
    titleTag: 'Debt Avalanche Calculator — Pay Off Highest Interest Debt First | CalcKarma',
    metaDescription: 'The debt avalanche method targets highest-interest debt first to minimize total interest paid. Calculate your savings now.',
    intro: 'The avalanche method targets highest-interest debt first to minimize total interest paid.',
    keywords: ['debt avalanche', 'avalanche method', 'highest interest first', 'debt payoff'],
    inputSchema: [
      { key: 'debt1Balance', label: 'Debt 1 Balance', type: 'number', prefix: '$', defaultValue: 2000 },
      { key: 'debt1Rate', label: 'Debt 1 APR', type: 'number', suffix: '%', defaultValue: 22 },
      { key: 'debt1MinPayment', label: 'Debt 1 Min Payment', type: 'number', prefix: '$', defaultValue: 50 },
      { key: 'debt2Balance', label: 'Debt 2 Balance', type: 'number', prefix: '$', defaultValue: 6000, optional: true },
      { key: 'debt2Rate', label: 'Debt 2 APR', type: 'number', suffix: '%', defaultValue: 18, optional: true },
      { key: 'debt2MinPayment', label: 'Debt 2 Min Payment', type: 'number', prefix: '$', defaultValue: 120, optional: true },
      { key: 'extraBudget', label: 'Extra Monthly Budget', type: 'number', prefix: '$', defaultValue: 100 },
    ],
    outputLabels: [
      { key: 'totalMonths', label: 'Total Payoff Time', format: 'months', primary: true },
      { key: 'totalInterest', label: 'Total Interest Paid', format: 'currency' },
      { key: 'totalDebt', label: 'Total Debt', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      type Debt = { balance: number; rate: number; minPayment: number }
      const debts: Debt[] = [
        { balance: n(inputs.debt1Balance), rate: n(inputs.debt1Rate) / 100 / 12, minPayment: n(inputs.debt1MinPayment) },
      ]
      if (n(inputs.debt2Balance || 0) > 0) debts.push({ balance: n(inputs.debt2Balance), rate: n(inputs.debt2Rate || 18) / 100 / 12, minPayment: n(inputs.debt2MinPayment || 0) })
      debts.sort((a, b) => b.rate - a.rate) // highest rate first
      let extra = n(inputs.extraBudget)
      let months = 0, totalInterest = 0
      const bals = debts.map(d => d.balance)
      while (bals.some(b => b > 0) && months < 600) {
        let availableExtra = extra
        for (let i = 0; i < debts.length; i++) {
          if (bals[i] <= 0) { availableExtra += debts[i].minPayment; continue }
          const interest = bals[i] * debts[i].rate
          totalInterest += interest
          bals[i] += interest
          const payment = debts[i].minPayment + (i === debts.findIndex((_,j) => bals[j] > 0) ? availableExtra : 0)
          bals[i] = Math.max(0, bals[i] - payment)
        }
        months++
      }
      const totalDebt = debts.reduce((s, d) => s + d.balance, 0)
      return {
        totalMonths: months,
        totalInterest: Math.round(totalInterest),
        totalDebt: Math.round(totalDebt),
        insight: `Using the avalanche method, you'll pay ${fmt(Math.round(totalInterest), 'currency')} in interest over ${months} months. This minimizes total interest compared to the snowball method.`,
        nextStep: 'Create a complete budget to free up more debt payoff money.',
        nextSlug: 'budget-calculator',
      }
    },
    assumptions: ['Minimum payments held constant', 'Extra budget applied to highest-rate balance first', 'No new debt added'],
    formula: 'Each month: balance += balance × monthly rate; pay min on all, throw extra at highest-rate balance',
    sources: [{ label: 'NerdWallet — Debt Avalanche', url: 'https://www.nerdwallet.com/article/finance/what-is-a-debt-avalanche' }],
    relatedSlugs: ['debt-snowball-calculator', 'credit-card-payoff-calculator', 'budget-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 10. DEBT-TO-INCOME ────────────────────────────────────────────────────
  {
    slug: 'debt-to-income-calculator',
    category: 'financial-calculators',
    title: 'Debt-to-Income Ratio Calculator',
    h1: 'Debt-to-Income (DTI) Ratio Calculator',
    titleTag: 'Debt-to-Income Ratio Calculator — Calculate Your DTI | CalcKarma',
    metaDescription: 'Calculate your debt-to-income ratio (DTI). See if you qualify for a mortgage or loan and understand what lenders see.',
    intro: 'Your DTI ratio tells lenders how much of your income goes toward debt. Most lenders prefer under 43%.',
    keywords: ['debt to income ratio', 'DTI calculator', 'DTI ratio', 'qualify for mortgage'],
    inputSchema: [
      { key: 'grossIncome', label: 'Gross Monthly Income', type: 'number', prefix: '$', defaultValue: 7500 },
      { key: 'mortgage', label: 'Mortgage / Rent Payment', type: 'number', prefix: '$', defaultValue: 1800 },
      { key: 'carLoans', label: 'Car Loan Payments', type: 'number', prefix: '$', defaultValue: 400, optional: true },
      { key: 'studentLoans', label: 'Student Loan Payments', type: 'number', prefix: '$', defaultValue: 300, optional: true },
      { key: 'creditCards', label: 'Credit Card Min Payments', type: 'number', prefix: '$', defaultValue: 150, optional: true },
      { key: 'otherDebts', label: 'Other Monthly Debt', type: 'number', prefix: '$', defaultValue: 0, optional: true },
    ],
    outputLabels: [
      { key: 'dti', label: 'Total DTI Ratio', format: 'percentage', primary: true },
      { key: 'frontEndDti', label: 'Front-End DTI (Housing Only)', format: 'percentage' },
      { key: 'totalMonthlyDebt', label: 'Total Monthly Debt', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const income = n(inputs.grossIncome)
      const housing = n(inputs.mortgage)
      const total = housing + n(inputs.carLoans || 0) + n(inputs.studentLoans || 0) + n(inputs.creditCards || 0) + n(inputs.otherDebts || 0)
      const dti = income > 0 ? (total / income) * 100 : 0
      const frontEnd = income > 0 ? (housing / income) * 100 : 0
      const label = dti < 36 ? 'excellent' : dti < 43 ? 'acceptable' : dti < 50 ? 'high' : 'very high'
      return {
        dti: Math.round(dti * 10) / 10,
        frontEndDti: Math.round(frontEnd * 10) / 10,
        totalMonthlyDebt: Math.round(total),
        insight: `Your DTI of ${dti.toFixed(1)}% is ${label}. Most mortgage lenders prefer total DTI under 43%. Your front-end DTI (housing only) is ${frontEnd.toFixed(1)}% — lenders prefer this under 28%.`,
        nextStep: 'See how much home you can afford at this income level.',
        nextSlug: 'home-affordability-calculator',
      }
    },
    assumptions: ['Uses gross (pre-tax) monthly income', 'Includes all recurring monthly debt obligations', 'Front-end DTI includes only housing payment'],
    formula: 'DTI = (Total Monthly Debt Payments ÷ Gross Monthly Income) × 100',
    sources: [{ label: 'CFPB — Debt-to-Income Ratio Guide', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/' }],
    relatedSlugs: ['home-affordability-calculator', 'mortgage-income-calculator', 'budget-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 11. BUDGET CALCULATOR ─────────────────────────────────────────────────
  {
    slug: 'budget-calculator',
    category: 'financial-calculators',
    title: 'Budget Calculator',
    h1: 'Monthly Budget Calculator',
    titleTag: 'Budget Calculator — Monthly Budget Planner | CalcKarma',
    metaDescription: 'Build a monthly budget with the 50/30/20 rule. Enter your income and expenses to see where your money goes.',
    intro: 'Break down your monthly income by needs, wants, and savings using the 50/30/20 framework.',
    keywords: ['budget calculator', 'monthly budget', '50 30 20 rule', 'budgeting tool'],
    inputSchema: [
      { key: 'monthlyIncome', label: 'Monthly Take-Home Income', type: 'number', prefix: '$', defaultValue: 5500 },
      { key: 'housing', label: 'Housing (rent/mortgage)', type: 'number', prefix: '$', defaultValue: 1500 },
      { key: 'utilities', label: 'Utilities', type: 'number', prefix: '$', defaultValue: 200 },
      { key: 'groceries', label: 'Groceries', type: 'number', prefix: '$', defaultValue: 400 },
      { key: 'transport', label: 'Transportation', type: 'number', prefix: '$', defaultValue: 350 },
      { key: 'insurance', label: 'Insurance', type: 'number', prefix: '$', defaultValue: 250 },
      { key: 'dining', label: 'Dining & Entertainment', type: 'number', prefix: '$', defaultValue: 300, optional: true },
      { key: 'subscriptions', label: 'Subscriptions', type: 'number', prefix: '$', defaultValue: 80, optional: true },
      { key: 'savings', label: 'Monthly Savings / Investing', type: 'number', prefix: '$', defaultValue: 500 },
      { key: 'debtPayments', label: 'Debt Payments', type: 'number', prefix: '$', defaultValue: 400, optional: true },
    ],
    outputLabels: [
      { key: 'remaining', label: 'Money Remaining', format: 'currency', primary: true },
      { key: 'totalExpenses', label: 'Total Monthly Expenses', format: 'currency' },
      { key: 'savingsRate', label: 'Savings Rate', format: 'percentage' },
      { key: 'needs', label: 'Needs Spending', format: 'currency' },
      { key: 'wants', label: 'Wants Spending', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const income = n(inputs.monthlyIncome)
      const needs = n(inputs.housing) + n(inputs.utilities) + n(inputs.groceries) + n(inputs.transport) + n(inputs.insurance) + n(inputs.debtPayments || 0)
      const wants = n(inputs.dining || 0) + n(inputs.subscriptions || 0)
      const savingsAmt = n(inputs.savings)
      const total = needs + wants + savingsAmt
      const remaining = income - total
      const savingsRate = income > 0 ? (savingsAmt / income) * 100 : 0
      return {
        remaining: Math.round(remaining),
        totalExpenses: Math.round(total),
        savingsRate: Math.round(savingsRate * 10) / 10,
        needs: Math.round(needs),
        wants: Math.round(wants),
        insight: remaining >= 0
          ? `You have ${fmt(Math.round(remaining), 'currency')} unallocated after expenses. Your savings rate is ${savingsRate.toFixed(1)}% — most advisors recommend 20%+.`
          : `You're overspending by ${fmt(Math.round(Math.abs(remaining)), 'currency')}/month. Reducing wants spending is often the fastest lever.`,
        nextStep: 'Set a specific savings goal to put unallocated funds to work.',
        nextSlug: 'savings-goal-calculator',
      }
    },
    assumptions: ['Uses after-tax (take-home) income', '50/30/20 framework: 50% needs, 30% wants, 20% savings is a general guideline'],
    formula: 'Remaining = Income – Needs – Wants – Savings; Savings Rate = Savings ÷ Income',
    sources: [{ label: 'CFPB — Budgeting Guide', url: 'https://www.consumerfinance.gov/consumer-tools/budget/' }],
    relatedSlugs: ['savings-goal-calculator', 'debt-to-income-calculator', 'compound-interest-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 12. SAVINGS GOAL ─────────────────────────────────────────────────────
  {
    slug: 'savings-goal-calculator',
    category: 'financial-calculators',
    title: 'Savings Goal Calculator',
    h1: 'Savings Goal Calculator',
    titleTag: 'Savings Goal Calculator — How Much to Save Per Month | CalcKarma',
    metaDescription: 'Calculate how much to save each month to reach any financial goal. Enter your target, timeline, and current savings.',
    intro: 'Find out exactly how much to save monthly to reach any financial goal on your timeline.',
    keywords: ['savings goal calculator', 'how much to save', 'savings plan'],
    inputSchema: [
      { key: 'goalAmount', label: 'Savings Goal', type: 'number', prefix: '$', defaultValue: 20000 },
      { key: 'currentSavings', label: 'Current Savings', type: 'number', prefix: '$', defaultValue: 2000 },
      { key: 'months', label: 'Months to Reach Goal', type: 'number', defaultValue: 24 },
      { key: 'annualReturn', label: 'Annual Return (if invested)', type: 'number', suffix: '%', defaultValue: 4.5, step: 0.5, optional: true },
    ],
    outputLabels: [
      { key: 'monthlySavings', label: 'Monthly Savings Needed', format: 'currency', primary: true },
      { key: 'totalContributions', label: 'Total Contributions', format: 'currency' },
      { key: 'interestEarned', label: 'Interest Earned', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const goal = n(inputs.goalAmount)
      const current = n(inputs.currentSavings)
      const months = n(inputs.months)
      const rate = n(inputs.annualReturn || 0) / 100 / 12
      const remaining = goal - current * Math.pow(1 + rate, months)
      const monthly = rate === 0 ? remaining / months : (remaining * rate) / (Math.pow(1 + rate, months) - 1)
      const totalContrib = Math.max(0, monthly) * months + current
      return {
        monthlySavings: Math.round(Math.max(0, monthly)),
        totalContributions: Math.round(totalContrib),
        interestEarned: Math.round(Math.max(0, goal - totalContrib)),
        insight: `Save ${fmt(Math.round(Math.max(0, monthly)), 'currency')}/month for ${months} months to reach your ${fmt(goal, 'currency')} goal${rate > 0 ? ', including investment growth' : ''}.`,
        nextStep: 'See how compound interest accelerates long-term savings.',
        nextSlug: 'compound-interest-calculator',
      }
    },
    assumptions: ['Rate of return is assumed constant', 'Returns not tax-adjusted', 'Current savings start accruing immediately'],
    formula: 'Monthly = (Goal – Current × (1+r)ⁿ) × r / ((1+r)ⁿ – 1)',
    sources: [{ label: 'Investopedia — Future Value Formula', url: 'https://www.investopedia.com/terms/f/futurevalue.asp' }],
    relatedSlugs: ['compound-interest-calculator', 'budget-calculator', 'salary-to-hourly-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 13. COMPOUND INTEREST ────────────────────────────────────────────────
  {
    slug: 'compound-interest-calculator',
    category: 'financial-calculators',
    title: 'Compound Interest Calculator',
    h1: 'Compound Interest Calculator',
    titleTag: 'Compound Interest Calculator — Grow Your Money Over Time | CalcKarma',
    metaDescription: 'Calculate compound interest growth over any time period. See how initial investment, contributions, and rate affect your final balance.',
    intro: 'See how your money grows with compound interest, including regular contributions.',
    keywords: ['compound interest calculator', 'investment growth', 'compound interest formula'],
    inputSchema: [
      { key: 'principal', label: 'Initial Investment', type: 'number', prefix: '$', defaultValue: 10000 },
      { key: 'monthlyContribution', label: 'Monthly Contribution', type: 'number', prefix: '$', defaultValue: 200 },
      { key: 'annualRate', label: 'Annual Interest Rate', type: 'number', suffix: '%', defaultValue: 7, step: 0.5 },
      { key: 'years', label: 'Years to Grow', type: 'number', defaultValue: 20 },
      { key: 'compoundFrequency', label: 'Compounding Frequency', type: 'select', defaultValue: 12, options: [{ label: 'Monthly', value: 12 }, { label: 'Quarterly', value: 4 }, { label: 'Annually', value: 1 }] },
    ],
    outputLabels: [
      { key: 'finalBalance', label: 'Final Balance', format: 'currency', primary: true },
      { key: 'totalContributions', label: 'Total Contributions', format: 'currency' },
      { key: 'interestEarned', label: 'Interest Earned', format: 'currency' },
      { key: 'growthMultiple', label: 'Growth Multiple', format: 'number' },
    ],
    compute(inputs): ComputeResult {
      const p = n(inputs.principal)
      const pmt = n(inputs.monthlyContribution)
      const rate = n(inputs.annualRate) / 100
      const years = n(inputs.years)
      const freq = n(inputs.compoundFrequency)
      const r = rate / freq
      const periods = freq * years
      const monthlyPeriods = 12 * years
      const principalGrown = p * Math.pow(1 + r, periods)
      const contribGrown = pmt * ((Math.pow(1 + rate / 12, monthlyPeriods) - 1) / (rate / 12))
      const finalBalance = principalGrown + contribGrown
      const totalContributions = p + pmt * monthlyPeriods
      const interestEarned = finalBalance - totalContributions
      return {
        finalBalance: Math.round(finalBalance),
        totalContributions: Math.round(totalContributions),
        interestEarned: Math.round(interestEarned),
        growthMultiple: Math.round((finalBalance / totalContributions) * 10) / 10,
        insight: `After ${years} years, ${fmt(Math.round(interestEarned), 'currency')} of your ${fmt(Math.round(finalBalance), 'currency')} balance is interest — ${Math.round((interestEarned / finalBalance) * 100)}% of your total wealth came from compounding, not contributions.`,
        nextStep: 'Set a specific savings goal to match this growth plan.',
        nextSlug: 'savings-goal-calculator',
      }
    },
    assumptions: ['Constant rate of return (no market volatility)', 'Contributions made at start of each month', 'No taxes or fees deducted'],
    formula: 'A = P(1 + r/n)^(nt) + PMT × [(1 + r/n)^(nt) – 1] / (r/n)',
    sources: [{ label: 'Investopedia — Compound Interest', url: 'https://www.investopedia.com/terms/c/compoundinterest.asp' }],
    relatedSlugs: ['savings-goal-calculator', 'budget-calculator', 'raise-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 14. SALARY TO HOURLY ─────────────────────────────────────────────────
  {
    slug: 'salary-to-hourly-calculator',
    category: 'salary-calculators',
    title: 'Salary to Hourly Calculator',
    h1: 'Salary to Hourly Calculator',
    titleTag: 'Salary to Hourly Calculator — Convert Annual Pay to Hourly Rate | CalcKarma',
    metaDescription: 'Convert your annual salary to an hourly rate. Adjust for weeks worked and hours per week.',
    intro: 'Convert your annual salary to an equivalent hourly wage.',
    keywords: ['salary to hourly', 'annual salary to hourly rate', 'convert salary'],
    inputSchema: [
      { key: 'annualSalary', label: 'Annual Salary', type: 'number', prefix: '$', defaultValue: 75000 },
      { key: 'hoursPerWeek', label: 'Hours per Week', type: 'number', defaultValue: 40 },
      { key: 'weeksPerYear', label: 'Weeks Worked per Year', type: 'number', defaultValue: 52 },
    ],
    outputLabels: [
      { key: 'hourlyRate', label: 'Hourly Rate', format: 'currency', primary: true },
      { key: 'dailyRate', label: 'Daily Rate (8 hrs)', format: 'currency' },
      { key: 'weeklyRate', label: 'Weekly Rate', format: 'currency' },
      { key: 'monthlyRate', label: 'Monthly Rate', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const annual = n(inputs.annualSalary)
      const hours = n(inputs.hoursPerWeek)
      const weeks = n(inputs.weeksPerYear)
      const hourlyRate = hours * weeks > 0 ? annual / (hours * weeks) : 0
      return {
        hourlyRate: Math.round(hourlyRate * 100) / 100,
        dailyRate: Math.round(hourlyRate * 8 * 100) / 100,
        weeklyRate: Math.round(annual / weeks * 100) / 100,
        monthlyRate: Math.round(annual / 12 * 100) / 100,
        insight: `Your ${fmt(annual, 'currency')} salary equals ${fmt(Math.round(hourlyRate * 100) / 100, 'currency')}/hour assuming ${hours} hours/week, ${weeks} weeks/year.`,
        nextStep: 'Calculate the impact of a raise on your hourly and annual pay.',
        nextSlug: 'raise-calculator',
      }
    },
    assumptions: ['Does not account for paid time off or benefits', 'Pre-tax calculation'],
    formula: 'Hourly Rate = Annual Salary ÷ (Hours per Week × Weeks per Year)',
    sources: [{ label: 'BLS — Occupational Employment Statistics', url: 'https://www.bls.gov/oes/' }],
    relatedSlugs: ['hourly-to-salary-calculator', 'raise-calculator', 'overtime-pay-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 15. HOURLY TO SALARY ─────────────────────────────────────────────────
  {
    slug: 'hourly-to-salary-calculator',
    category: 'salary-calculators',
    title: 'Hourly to Salary Calculator',
    h1: 'Hourly to Salary Calculator',
    titleTag: 'Hourly to Salary Calculator — Convert Hourly Pay to Annual Salary | CalcKarma',
    metaDescription: 'Convert your hourly wage to an annual salary. Adjust hours and weeks to get an accurate yearly estimate.',
    intro: 'Convert your hourly rate to an equivalent annual salary.',
    keywords: ['hourly to salary', 'hourly wage to annual salary', 'convert hourly pay'],
    inputSchema: [
      { key: 'hourlyRate', label: 'Hourly Rate', type: 'number', prefix: '$', defaultValue: 25, step: 0.25 },
      { key: 'hoursPerWeek', label: 'Hours per Week', type: 'number', defaultValue: 40 },
      { key: 'weeksPerYear', label: 'Weeks Worked per Year', type: 'number', defaultValue: 52 },
    ],
    outputLabels: [
      { key: 'annualSalary', label: 'Annual Salary', format: 'currency', primary: true },
      { key: 'monthlyPay', label: 'Monthly Pay', format: 'currency' },
      { key: 'weeklyPay', label: 'Weekly Pay', format: 'currency' },
      { key: 'dailyPay', label: 'Daily Pay (8 hrs)', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const rate = n(inputs.hourlyRate)
      const hours = n(inputs.hoursPerWeek)
      const weeks = n(inputs.weeksPerYear)
      const annual = rate * hours * weeks
      return {
        annualSalary: Math.round(annual),
        monthlyPay: Math.round(annual / 12),
        weeklyPay: Math.round(rate * hours),
        dailyPay: Math.round(rate * 8),
        insight: `At ${fmt(rate, 'currency')}/hour working ${hours} hours/week, you earn ${fmt(Math.round(annual), 'currency')}/year before taxes.`,
        nextStep: 'See what a raise would do to your total annual pay.',
        nextSlug: 'raise-calculator',
      }
    },
    assumptions: ['Pre-tax estimate', 'Does not account for overtime, bonuses, or benefits'],
    formula: 'Annual Salary = Hourly Rate × Hours per Week × Weeks per Year',
    sources: [{ label: 'BLS — Wage Data', url: 'https://www.bls.gov/bls/wages.htm' }],
    relatedSlugs: ['salary-to-hourly-calculator', 'raise-calculator', 'overtime-pay-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 16. RAISE CALCULATOR ─────────────────────────────────────────────────
  {
    slug: 'raise-calculator',
    category: 'salary-calculators',
    title: 'Raise Calculator',
    h1: 'Raise Calculator',
    titleTag: 'Raise Calculator — New Salary & Monthly Impact After Raise | CalcKarma',
    metaDescription: 'Calculate your new salary after a raise. See monthly take-home impact and compare percent vs. flat-dollar raises.',
    intro: 'Calculate your new annual salary, monthly change, and hourly rate after a raise.',
    keywords: ['raise calculator', 'salary raise', 'pay raise calculator', 'new salary after raise'],
    inputSchema: [
      { key: 'currentSalary', label: 'Current Annual Salary', type: 'number', prefix: '$', defaultValue: 65000 },
      { key: 'raiseType', label: 'Raise Type', type: 'select', defaultValue: 'percent', options: [{ label: 'Percentage', value: 'percent' }, { label: 'Flat Dollar Amount', value: 'flat' }] },
      { key: 'raiseAmount', label: 'Raise Amount', type: 'number', defaultValue: 5, helpText: 'Enter % if percentage, or $ if flat' },
    ],
    outputLabels: [
      { key: 'newSalary', label: 'New Annual Salary', format: 'currency', primary: true },
      { key: 'raiseAmount', label: 'Annual Raise Amount', format: 'currency' },
      { key: 'monthlyIncrease', label: 'Monthly Increase', format: 'currency' },
      { key: 'newHourlyRate', label: 'New Hourly Rate (40hrs)', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const current = n(inputs.currentSalary)
      const amount = n(inputs.raiseAmount)
      const isPercent = inputs.raiseType === 'percent'
      const raiseAmt = isPercent ? current * (amount / 100) : amount
      const newSalary = current + raiseAmt
      return {
        newSalary: Math.round(newSalary),
        raiseAmount: Math.round(raiseAmt),
        monthlyIncrease: Math.round(raiseAmt / 12),
        newHourlyRate: Math.round((newSalary / 2080) * 100) / 100,
        insight: `Your raise is worth ${fmt(Math.round(raiseAmt), 'currency')}/year or ${fmt(Math.round(raiseAmt / 12), 'currency')}/month before taxes. This estimate excludes bonus, equity, and tax effects.`,
        nextStep: 'Convert your new salary to an exact hourly rate.',
        nextSlug: 'salary-to-hourly-calculator',
      }
    },
    assumptions: ['Pre-tax estimate', '2,080 working hours per year (40 hrs/week × 52 weeks)', 'Excludes bonus, equity, or benefits changes'],
    formula: 'New Salary = Current Salary + (Current Salary × Raise%) or + Flat Amount',
    sources: [{ label: 'BLS — Employee Compensation', url: 'https://www.bls.gov/ect/' }],
    relatedSlugs: ['salary-to-hourly-calculator', 'overtime-pay-calculator', 'commission-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 17. OVERTIME PAY ─────────────────────────────────────────────────────
  {
    slug: 'overtime-pay-calculator',
    category: 'salary-calculators',
    title: 'Overtime Pay Calculator',
    h1: 'Overtime Pay Calculator',
    titleTag: 'Overtime Pay Calculator — Weekly Overtime Earnings | CalcKarma',
    metaDescription: 'Calculate your weekly pay including overtime. See how extra hours at 1.5x or 2x rate impact your total earnings.',
    intro: 'Calculate your total weekly pay including time-and-a-half or double-time overtime.',
    keywords: ['overtime pay calculator', 'overtime calculator', 'time and a half calculator'],
    inputSchema: [
      { key: 'hourlyRate', label: 'Hourly Rate', type: 'number', prefix: '$', defaultValue: 22, step: 0.25 },
      { key: 'regularHours', label: 'Regular Hours Worked', type: 'number', defaultValue: 40 },
      { key: 'overtimeHours', label: 'Overtime Hours', type: 'number', defaultValue: 8 },
      { key: 'overtimeMultiplier', label: 'Overtime Rate', type: 'select', defaultValue: 1.5, options: [{ label: '1.5x (time and a half)', value: 1.5 }, { label: '2x (double time)', value: 2 }] },
    ],
    outputLabels: [
      { key: 'totalWeeklyPay', label: 'Total Weekly Pay', format: 'currency', primary: true },
      { key: 'regularPay', label: 'Regular Pay', format: 'currency' },
      { key: 'overtimePay', label: 'Overtime Pay', format: 'currency' },
      { key: 'overtimeRate', label: 'Overtime Hourly Rate', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const rate = n(inputs.hourlyRate)
      const regular = n(inputs.regularHours)
      const ot = n(inputs.overtimeHours)
      const mult = n(inputs.overtimeMultiplier)
      const otRate = rate * mult
      const regularPay = rate * regular
      const overtimePay = otRate * ot
      return {
        totalWeeklyPay: Math.round((regularPay + overtimePay) * 100) / 100,
        regularPay: Math.round(regularPay * 100) / 100,
        overtimePay: Math.round(overtimePay * 100) / 100,
        overtimeRate: Math.round(otRate * 100) / 100,
        insight: `Working ${ot} overtime hours at ${mult}x adds ${fmt(Math.round(overtimePay), 'currency')} to your weekly earnings. That's ${fmt(Math.round(overtimePay * 52), 'currency')} extra per year if consistent.`,
        nextStep: 'Convert your total earnings to an annual salary equivalent.',
        nextSlug: 'hourly-to-salary-calculator',
      }
    },
    assumptions: ['FLSA overtime applies to hours over 40/week for non-exempt employees', 'State laws may differ', 'Pre-tax estimate'],
    formula: 'Total Pay = (Regular Hours × Rate) + (Overtime Hours × Rate × Multiplier)',
    sources: [{ label: 'DOL — FLSA Overtime Rules', url: 'https://www.dol.gov/agencies/whd/overtime' }],
    relatedSlugs: ['salary-to-hourly-calculator', 'raise-calculator', 'commission-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 18. COMMISSION CALCULATOR ─────────────────────────────────────────────
  {
    slug: 'commission-calculator',
    category: 'salary-calculators',
    title: 'Commission Calculator',
    h1: 'Sales Commission Calculator',
    titleTag: 'Commission Calculator — Calculate Sales Commission Earnings | CalcKarma',
    metaDescription: 'Calculate your sales commission earnings. Supports flat rate, tiered, and gross margin commission structures.',
    intro: 'Calculate your commission earnings based on sales volume and commission rate.',
    keywords: ['commission calculator', 'sales commission', 'calculate commission'],
    inputSchema: [
      { key: 'salesAmount', label: 'Total Sales Amount', type: 'number', prefix: '$', defaultValue: 50000 },
      { key: 'commissionRate', label: 'Commission Rate', type: 'number', suffix: '%', defaultValue: 5, step: 0.1 },
      { key: 'baseSalary', label: 'Base Salary (monthly)', type: 'number', prefix: '$', defaultValue: 3000, optional: true },
    ],
    outputLabels: [
      { key: 'commissionEarned', label: 'Commission Earned', format: 'currency', primary: true },
      { key: 'totalPay', label: 'Total Monthly Pay', format: 'currency' },
      { key: 'effectiveHourly', label: 'Effective Hourly (40hr week)', format: 'currency' },
      { key: 'annualProjection', label: 'Annual Projection', format: 'currency' },
    ],
    compute(inputs): ComputeResult {
      const sales = n(inputs.salesAmount)
      const rate = n(inputs.commissionRate) / 100
      const base = n(inputs.baseSalary || 0)
      const commission = sales * rate
      const totalPay = base + commission
      return {
        commissionEarned: Math.round(commission),
        totalPay: Math.round(totalPay),
        effectiveHourly: Math.round((totalPay / (40 * 4.33)) * 100) / 100,
        annualProjection: Math.round(totalPay * 12),
        insight: `At ${n(inputs.commissionRate)}% on ${fmt(sales, 'currency')} in sales, you earn ${fmt(Math.round(commission), 'currency')} in commission${base > 0 ? ` plus your ${fmt(base, 'currency')} base` : ''}.`,
        nextStep: 'Calculate what a salary raise would mean compared to commission income.',
        nextSlug: 'raise-calculator',
      }
    },
    assumptions: ['Flat commission rate applied to gross sales', 'No tiered structure or clawback modeled', 'Pre-tax estimate'],
    formula: 'Commission = Sales Amount × Commission Rate',
    sources: [{ label: 'BLS — Sales Occupations', url: 'https://www.bls.gov/ooh/sales/' }],
    relatedSlugs: ['raise-calculator', 'salary-to-hourly-calculator', 'overtime-pay-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 19. PERCENTAGE CALCULATOR ─────────────────────────────────────────────
  {
    slug: 'percentage-calculator',
    category: 'math-calculators',
    title: 'Percentage Calculator',
    h1: 'Percentage Calculator',
    titleTag: 'Percentage Calculator — Find Percent of Any Number | CalcKarma',
    metaDescription: 'Calculate percentages instantly. Find what percent of a number is, percent change, or what percentage one number is of another.',
    intro: 'Calculate any percentage: find a percentage of a number, calculate percent change, or find what percentage one number is of another.',
    keywords: ['percentage calculator', 'percent calculator', 'what percent', 'percent of number'],
    inputSchema: [
      { key: 'calcType', label: 'Calculation Type', type: 'select', defaultValue: 'ofNumber', options: [
        { label: 'What is X% of Y?', value: 'ofNumber' },
        { label: 'X is what % of Y?', value: 'whatPercent' },
        { label: 'Percent change from X to Y', value: 'change' },
      ]},
      { key: 'valueA', label: 'First Value (X)', type: 'number', defaultValue: 25 },
      { key: 'valueB', label: 'Second Value (Y)', type: 'number', defaultValue: 200 },
    ],
    outputLabels: [
      { key: 'result', label: 'Result', format: 'number', primary: true },
      { key: 'explanation', label: 'Calculation', format: 'text' },
    ],
    compute(inputs): ComputeResult {
      const a = n(inputs.valueA)
      const b = n(inputs.valueB)
      const type = inputs.calcType as string
      let result = 0, explanation = ''
      if (type === 'ofNumber') {
        result = (a / 100) * b
        explanation = `${a}% of ${b} = ${Math.round(result * 100) / 100}`
      } else if (type === 'whatPercent') {
        result = b > 0 ? (a / b) * 100 : 0
        explanation = `${a} is ${Math.round(result * 100) / 100}% of ${b}`
      } else {
        result = b > 0 ? ((b - a) / Math.abs(a)) * 100 : 0
        explanation = `Change from ${a} to ${b} = ${result >= 0 ? '+' : ''}${Math.round(result * 100) / 100}%`
      }
      return {
        result: Math.round(result * 1000) / 1000,
        explanation,
        insight: explanation,
        nextStep: 'Use the salary raise calculator to apply percentages to income.',
        nextSlug: 'raise-calculator',
      }
    },
    assumptions: ['Standard percentage formula — no rounding applied to inputs'],
    formula: 'X% of Y = (X ÷ 100) × Y | X is what % of Y = (X ÷ Y) × 100 | % Change = ((Y – X) ÷ |X|) × 100',
    sources: [{ label: 'Khan Academy — Percentages', url: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-percent-word-problems/a/percent-word-problems' }],
    relatedSlugs: ['raise-calculator', 'commission-calculator', 'bmi-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 20. BMI CALCULATOR ────────────────────────────────────────────────────
  {
    slug: 'bmi-calculator',
    category: 'health-calculators',
    title: 'BMI Calculator',
    h1: 'BMI Calculator (Body Mass Index)',
    titleTag: 'BMI Calculator — Calculate Your Body Mass Index | CalcKarma',
    metaDescription: 'Calculate your BMI (Body Mass Index) in seconds. See your BMI category and understand what the number means.',
    intro: 'Calculate your Body Mass Index (BMI) and understand what your result means.',
    keywords: ['BMI calculator', 'body mass index', 'calculate BMI', 'healthy weight'],
    inputSchema: [
      { key: 'unit', label: 'Unit System', type: 'select', defaultValue: 'imperial', options: [{ label: 'Imperial (lbs, inches)', value: 'imperial' }, { label: 'Metric (kg, cm)', value: 'metric' }] },
      { key: 'weightLbs', label: 'Weight (lbs)', type: 'number', defaultValue: 170 },
      { key: 'heightFt', label: 'Height (feet)', type: 'number', defaultValue: 5, optional: true },
      { key: 'heightIn', label: 'Height (inches)', type: 'number', defaultValue: 10, optional: true },
      { key: 'weightKg', label: 'Weight (kg)', type: 'number', defaultValue: 70, optional: true },
      { key: 'heightCm', label: 'Height (cm)', type: 'number', defaultValue: 175, optional: true },
    ],
    outputLabels: [
      { key: 'bmi', label: 'BMI', format: 'number', primary: true },
      { key: 'category', label: 'BMI Category', format: 'text' },
    ],
    compute(inputs): ComputeResult {
      const isMetric = inputs.unit === 'metric'
      let bmi = 0
      if (isMetric) {
        const kg = n(inputs.weightKg || 70)
        const m = n(inputs.heightCm || 175) / 100
        bmi = m > 0 ? kg / (m * m) : 0
      } else {
        const lbs = n(inputs.weightLbs)
        const inches = n(inputs.heightFt || 5) * 12 + n(inputs.heightIn || 10)
        bmi = inches > 0 ? (lbs / (inches * inches)) * 703 : 0
      }
      const rounded = Math.round(bmi * 10) / 10
      const category = rounded < 18.5 ? 'Underweight' : rounded < 25 ? 'Normal weight' : rounded < 30 ? 'Overweight' : 'Obese'
      return {
        bmi: rounded,
        category,
        insight: `A BMI of ${rounded} falls in the "${category}" range (WHO classification). BMI is a screening tool — it does not diagnose body fatness or health. Always consult a healthcare provider.`,
        nextStep: 'Understand your cost of living and income context.',
        nextSlug: 'cost-of-living-calculator',
      }
    },
    assumptions: ['WHO BMI classification used', 'BMI does not account for age, sex, ethnicity, or muscle mass', 'For adults 18+ only'],
    formula: 'BMI = weight(kg) ÷ height(m)² | Imperial: BMI = (weight(lbs) ÷ height(in)²) × 703',
    sources: [{ label: 'CDC — About BMI for Adults', url: 'https://www.cdc.gov/healthyweight/assessing/bmi/adult_bmi/index.html' }],
    relatedSlugs: ['cost-of-living-calculator', 'budget-calculator', 'percentage-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },

  // ── 21. COST OF LIVING ────────────────────────────────────────────────────
  {
    slug: 'cost-of-living-calculator',
    category: 'financial-calculators',
    title: 'Cost of Living Calculator',
    h1: 'Cost of Living Comparison Calculator',
    titleTag: 'Cost of Living Calculator — Compare Cities & Salary Requirements | CalcKarma',
    metaDescription: 'Compare the cost of living between cities. See what salary you need in a new city to maintain the same lifestyle.',
    intro: 'Estimate the equivalent salary you need in a new city to maintain your current standard of living.',
    keywords: ['cost of living calculator', 'cost of living comparison', 'salary by city', 'relocate salary'],
    inputSchema: [
      { key: 'currentSalary', label: 'Current Annual Salary', type: 'number', prefix: '$', defaultValue: 80000 },
      { key: 'currentCOL', label: 'Current City Cost Index', type: 'number', defaultValue: 100, helpText: 'Use 100 as baseline. NYC ≈ 187, Austin ≈ 118, rural Midwest ≈ 80' },
      { key: 'newCOL', label: 'New City Cost Index', type: 'number', defaultValue: 140, helpText: 'Find city indices at Numbeo or Expatistan' },
    ],
    outputLabels: [
      { key: 'equivalentSalary', label: 'Equivalent Salary Needed', format: 'currency', primary: true },
      { key: 'salaryDifference', label: 'Salary Adjustment Needed', format: 'currency' },
      { key: 'costDifferencePercent', label: 'Cost Difference', format: 'percentage' },
    ],
    compute(inputs): ComputeResult {
      const salary = n(inputs.currentSalary)
      const currentCol = n(inputs.currentCOL)
      const newCol = n(inputs.newCOL)
      const equivalent = currentCol > 0 ? salary * (newCol / currentCol) : salary
      const diff = equivalent - salary
      const pctDiff = currentCol > 0 ? ((newCol - currentCol) / currentCol) * 100 : 0
      return {
        equivalentSalary: Math.round(equivalent),
        salaryDifference: Math.round(Math.abs(diff)),
        costDifferencePercent: Math.round(pctDiff * 10) / 10,
        insight: diff > 0
          ? `You'd need ${fmt(Math.round(equivalent), 'currency')} in the new city — ${fmt(Math.round(diff), 'currency')} more than your current salary — to maintain your lifestyle.`
          : `The new city is cheaper. You could maintain your lifestyle on ${fmt(Math.round(equivalent), 'currency')}, saving ${fmt(Math.round(Math.abs(diff)), 'currency')} vs your current salary.`,
        nextStep: 'Build a budget for your new city\'s income level.',
        nextSlug: 'budget-calculator',
      }
    },
    assumptions: ['Cost index is a composite estimate — individual expenses vary widely', 'Salary comparison is pre-tax and does not account for state income tax differences', 'Housing typically drives 40–50% of cost of living variation'],
    formula: 'Equivalent Salary = Current Salary × (New City COL Index ÷ Current City COL Index)',
    sources: [{ label: 'Numbeo — Cost of Living Index', url: 'https://www.numbeo.com/cost-of-living/rankings.jsp' }, { label: 'NerdWallet — Cost of Living Calculator', url: 'https://www.nerdwallet.com/cost-of-living-calculator' }],
    relatedSlugs: ['budget-calculator', 'salary-to-hourly-calculator', 'home-affordability-calculator'],
    lastUpdated: '2025-01-01',
    changeNote: 'Initial release',
  },
]

export const calculatorBySlug = (slug: string): Calculator | undefined => {
  const cleanSlug = slug?.trim().toLowerCase()

  return calculators.find(
    c => c.slug.toLowerCase() === cleanSlug
  )
}

export const calculatorsByCategory = (category: string): Calculator[] =>
  calculators.filter((c) => c.category === category)

export const featuredCalculators = (): Calculator[] =>
  ['mortgage-calculator', 'credit-card-payoff-calculator', 'salary-to-hourly-calculator', 'bmi-calculator', 'compound-interest-calculator', 'raise-calculator'].map(slug => calculators.find(c => c.slug === slug)!).filter(Boolean)
