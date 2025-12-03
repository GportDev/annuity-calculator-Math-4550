# Annuity Calculator

A comprehensive Single Page Application (SPA) for calculating increasing and decreasing annuities with geometric and arithmetic growth patterns.

## Features

- **Dual Calculation Types**
  - Geometric growth/decline (constant percentage rate)
  - Arithmetic growth/decline (constant amount)

- **Present Value & Future Value**
  - Toggle between PV and FV calculations
  - Accurate to at least 4 decimal places

- **Annuity Types**
  - Ordinary annuity (end-of-period payments)
  - Annuity due (beginning-of-period payments)

- **Interactive UI**
  - Synchronized sliders and text inputs
  - Real-time calculation updates
  - Visual indicators for increasing/decreasing annuities
  - Detailed calculation breakdown with step-by-step solutions

- **Comparison Mode**
  - Side-by-side comparison of different scenarios
  - Difference calculations for easy analysis

- **Additional Features**
  - Copy results to clipboard
  - Period-by-period details table
  - Responsive design for mobile and desktop
  - Modern, accessible UI with ShadcnUI components

## Technical Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Form Management**: React Hook Form
- **Validation**: Zod
- **Styling**: TailwindCSS
- **UI Components**: ShadcnUI (Radix UI primitives)
- **Icons**: Lucide React

## Mathematical Formulas

### Geometric Increasing Annuity

**Present Value:**
- If i ≠ g: `PV = C × [(1 - ((1+g)/(1+i))^n) / (i - g)]`
- If i = g: `PV = C × n / (1 + i)`

**Future Value:**
- If i ≠ g: `FV = C × [((1+i)^n - (1+g)^n) / (i - g)]`
- If i = g: `FV = C × n × (1+i)^(n-1)`

### Arithmetic Increasing Annuity

**Present Value:**
```
PV = (C/i) × [1 - (1+i)^(-n)] + (G/i) × [(1 - (1+i)^(-n))/i - n/(1+i)^n]
```

**Future Value:**
```
FV = (C/i) × [(1+i)^n - 1] + (G/i) × [((1+i)^n - 1)/i - n]
```

**For annuity due:** Multiply result by `(1+i)`

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/                    # ShadcnUI components
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── slider.tsx
│   │   ├── button.tsx
│   │   ├── select.tsx
│   │   ├── switch.tsx
│   │   ├── alert.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   ├── tabs.tsx
│   │   └── label.tsx
│   ├── FormInput.tsx          # Text input with label
│   ├── SliderInput.tsx        # Slider + input combo
│   ├── ResultCard.tsx         # Results display card
│   └── CalculationBreakdown.tsx # Detailed calculation steps
├── hooks/
│   └── useAnnuityCalculator.ts # Custom calculation hook
├── lib/
│   ├── calculations.ts        # Mathematical utilities
│   ├── schemas.ts             # Zod validation schemas
│   └── utils.ts               # General utilities
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles with Tailwind
```

## Input Parameters

| Parameter             | Range          | Step | Description                     |
| --------------------- | -------------- | ---- | ------------------------------- |
| Initial Payment (C)   | $100 - $10,000 | $100 | First payment amount            |
| Number of Periods (n) | 1 - 40         | 1    | Total number of payment periods |
| Interest Rate (i)     | 0.1% - 20%     | 0.1% | Interest rate per period        |
| Growth Rate (g)       | -10% - 10%     | 0.1% | Growth or decline rate          |

## Usage Examples

### Example 1: Increasing Geometric Annuity (PV)
- Initial Payment: $1,000
- Number of Periods: 10
- Interest Rate: 5%
- Growth Rate: 2%
- Annuity Type: Ordinary
- Calculation Type: Geometric
- Value Type: Present Value

This calculates the present value of an annuity where payments grow by 2% each period.

### Example 2: Decreasing Arithmetic Annuity (FV)
- Initial Payment: $5,000
- Number of Periods: 20
- Interest Rate: 6%
- Growth Rate: -3%
- Annuity Type: Due
- Calculation Type: Arithmetic
- Value Type: Future Value

This calculates the future value of an annuity where payments decrease by a constant dollar amount each period.

## Validation Rules

- All numeric inputs must be positive (except growth rate which can be negative)
- Interest rate and growth rate must be valid percentages within range
- Number of periods must be an integer
- Clear error messages displayed for invalid inputs

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

The application uses modern React patterns including:
- Functional components with hooks
- TypeScript for type safety
- Form validation with Zod schemas
- Real-time calculations with useEffect
- Responsive design with TailwindCSS

## License

MIT

## Author

Created for MATH-4550 coursework at TTU
