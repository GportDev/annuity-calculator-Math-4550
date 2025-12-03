import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { type AnnuityResult, formatCurrency, formatPercentage } from '@/lib/calculations';
import { TrendingUp, TrendingDown, DollarSign, Calculator } from 'lucide-react';

interface ResultCardProps {
  result: AnnuityResult;
  valueType: 'present' | 'future';
  growthRate: number;
}

export function ResultCard({ result, valueType, growthRate }: ResultCardProps) {
  const isIncreasing = growthRate > 0;
  const isDecreasing = growthRate < 0;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Calculation Result</CardTitle>
          {isIncreasing && (
            <Badge className="gap-1">
              <TrendingUp className="h-3 w-3" />
              Increasing
            </Badge>
          )}
          {isDecreasing && (
            <Badge variant="destructive" className="gap-1">
              <TrendingDown className="h-3 w-3" />
              Decreasing
            </Badge>
          )}
          {!isIncreasing && !isDecreasing && (
            <Badge variant="secondary">Level</Badge>
          )}
        </div>
        <CardDescription>
          {valueType === 'present' ? 'Present Value' : 'Future Value'} of Annuity
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-primary/5 p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            {valueType === 'present' ? 'Present Value' : 'Future Value'}
          </p>
          <p className="text-4xl font-bold text-primary">
            {formatCurrency(result.value)}
          </p>
        </div>

        <Separator />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>Total Payments</span>
            </div>
            <p className="text-xl font-semibold">{formatCurrency(result.totalPayments)}</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calculator className="h-4 w-4" />
              <span>Total Interest</span>
            </div>
            <p className={`text-xl font-semibold ${result.totalInterest >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(Math.abs(result.totalInterest))}
            </p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {result.effectiveGrowth >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>Effective Growth</span>
            </div>
            <p className="text-xl font-semibold">{formatPercentage(result.effectiveGrowth)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

