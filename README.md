# Annuity Calculator

A web application for calculating present and future values of increasing and decreasing annuities with geometric or arithmetic growth patterns.

## Features

- **Calculation Types**: Geometric (percentage-based) or Arithmetic (constant amount) growth/decline
- **Value Modes**: Present Value (PV) or Future Value (FV) calculations
- **Annuity Types**: Ordinary (end-of-period) or Due (beginning-of-period) payments
- **Real-time Updates**: Instant calculations as you adjust parameters
- **Copy Results**: Export calculation results to clipboard
- **Responsive Design**: Works on desktop and mobile devices

## Quick Start

```bash
# Install dependencies
pnpm install

# Start development server (runs on http://localhost:3000)
pnpm run dev

# Build for production
pnpm run build
```

## How to Use

1. Choose between **Present Value** or **Future Value** using the PV/FV toggle
2. Enter your parameters:
   - **Initial Payment (C)**: First payment amount
   - **Number of Periods (n)**: Total payment periods
   - **Interest Rate (i)**: Interest rate per period (%)
   - **Growth Rate (g)**: Growth or decline rate (%)
3. Select **Annuity Type**: Ordinary or Due
4. Select **Calculation Type**: Geometric or Arithmetic
5. View results and copy them if needed

## Formulas

### Geometric Growth

**Present Value:**
- If i ≠ g: `PV = C × [(1 - ((1+g)/(1+i))^n) / (i - g)]`
- If i = g: `PV = C × n / (1 + i)`

**Future Value:**
- If i ≠ g: `FV = C × [((1+i)^n - (1+g)^n) / (i - g)]`
- If i = g: `FV = C × n × (1+i)^(n-1)`

### Arithmetic Growth

**Present Value:**
`PV = (C/i) × [1 - (1+i)^(-n)] + (G/i) × [(1 - (1+i)^(-n))/i - n/(1+i)^n]`

**Future Value:**
`FV = (C/i) × [(1+i)^n - 1] + (G/i) × [((1+i)^n - 1)/i - n]`

*Note: For annuity due, multiply the result by `(1+i)`*

## Tech Stack

- React 19 + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- ShadcnUI components
- React Hook Form + Zod (validation)

## License

MIT

---

*Created for MATH-4550 at TTU*
