import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { type CalculationBreakdown as CalculationBreakdownType, formatCurrency } from '@/lib/calculations';
import { FileText, List } from 'lucide-react';

interface CalculationBreakdownProps {
  breakdown: CalculationBreakdownType;
  showPeriodDetails?: boolean;
}

export function CalculationBreakdown({ breakdown, showPeriodDetails = false }: CalculationBreakdownProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5" />
          Calculation Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <h4 className="font-semibold text-sm flex items-center gap-2">
            <Calculator className="h-4 w-4" />
            Formula
          </h4>
          <div className="rounded-md bg-muted p-3">
            <code className="text-sm">{breakdown.formula}</code>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <h4 className="font-semibold text-sm flex items-center gap-2">
            <List className="h-4 w-4" />
            Steps
          </h4>
          <ol className="space-y-2 list-decimal list-inside">
            {breakdown.steps.map((step, index) => (
              <li key={index} className="text-sm text-muted-foreground">
                <span className="ml-2">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {showPeriodDetails && breakdown.periodDetails && breakdown.periodDetails.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Period-by-Period Details</h4>
              <div className="max-h-96 overflow-auto rounded-md border">
                <table className="w-full text-xs">
                  <thead className="bg-muted sticky top-0">
                    <tr>
                      <th className="p-2 text-left">Period</th>
                      <th className="p-2 text-right">Payment</th>
                      <th className="p-2 text-right">PV</th>
                      <th className="p-2 text-right">FV</th>
                      <th className="p-2 text-right">Cumulative</th>
                    </tr>
                  </thead>
                  <tbody>
                    {breakdown.periodDetails.map((detail) => (
                      <tr key={detail.period} className="border-t hover:bg-muted/50">
                        <td className="p-2">{detail.period}</td>
                        <td className="p-2 text-right font-mono">
                          {formatCurrency(detail.payment)}
                        </td>
                        <td className="p-2 text-right font-mono text-muted-foreground">
                          {formatCurrency(detail.presentValue)}
                        </td>
                        <td className="p-2 text-right font-mono text-muted-foreground">
                          {formatCurrency(detail.futureValue)}
                        </td>
                        <td className="p-2 text-right font-mono font-semibold">
                          {formatCurrency(detail.cumulativeValue)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function Calculator({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="16" height="20" x="4" y="2" rx="2" />
      <line x1="8" x2="16" y1="6" y2="6" />
      <line x1="16" x2="16" y1="14" y2="18" />
      <path d="M16 10h.01" />
      <path d="M12 10h.01" />
      <path d="M8 10h.01" />
      <path d="M12 14h.01" />
      <path d="M8 14h.01" />
      <path d="M12 18h.01" />
      <path d="M8 18h.01" />
    </svg>
  );
}

