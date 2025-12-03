import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { annuityFormSchema, defaultFormValues, type AnnuityFormData } from '@/lib/schemas';
import { useAnnuityCalculator } from '@/hooks/useAnnuityCalculator';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { FormInput } from '@/components/FormInput';
import { ResultCard } from '@/components/ResultCard';
import { Calculator, Copy, RotateCcw, AlertCircle } from 'lucide-react';

function App() {
  const {
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<AnnuityFormData>({
    resolver: zodResolver(annuityFormSchema),
    defaultValues: defaultFormValues,
    mode: 'onChange',
  });

  const formData = watch();
  const { result, error } = useAnnuityCalculator(formData);

  const handleReset = () => {
    reset(defaultFormValues);
  };

  const handleCopyResults = async () => {
    if (!result) return;

    const text = `
Annuity Calculation Results
===========================
${formData.valueType === 'present' ? 'Present Value' : 'Future Value'}: $${result.value.toFixed(2)}
Total Payments: $${result.totalPayments.toFixed(2)}
Total Interest: $${result.totalInterest.toFixed(2)}
Effective Growth: ${result.effectiveGrowth.toFixed(2)}%

Parameters:
- Initial Payment: $${formData.initialPayment}
- Number of Periods: ${formData.numberOfPeriods}
- Interest Rate: ${formData.interestRate}%
- Growth Rate: ${formData.growthRate}%
- Annuity Type: ${formData.annuityType}
- Calculation Type: ${formData.calculationType}
    `.trim();

    try {
      await navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <Calculator className="h-10 w-10" />
            Annuity Calculator
          </h1>
          <p className="">
            Calculate increasing and decreasing annuities with geometric or arithmetic growth
          </p>
        </div>

        <div className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {result ? (
            <ResultCard
              result={result}
              valueType={formData.valueType}
              growthRate={formData.growthRate}
            />
          ) : (
            <div className="h-24" />
          )}

          <Card>
            <CardHeader className='flex flex-row justify-between items-center'>
              <div className='space-y-2'>
                <CardTitle>Input Parameters</CardTitle>
                <CardDescription>
                  Adjust the values to calculate your annuity
                </CardDescription>
              </div>
              <div className="flex items-center justify-center gap-2 h-10">
                <span className={`text-sm font-medium ${formData.valueType === 'present' ? 'text-foreground' : 'text-muted-foreground'}`}>
                  PV
                </span>
                <Switch
                  id="valueType"
                  checked={formData.valueType === 'future'}
                  onCheckedChange={(checked) => setValue('valueType', checked ? 'future' : 'present')}
                />
                <span className={`text-sm font-medium ${formData.valueType === 'future' ? 'text-foreground' : 'text-muted-foreground'}`}>
                  FV
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-0 md:grid md:grid-cols-3 gap-4 items-end">

              <FormInput
                id="initialPayment"
                label="Initial Payment (C)"
                value={formData.initialPayment}
                onChange={(value) => setValue('initialPayment', value)}
                min={0.01}
                step={1}
                prefix="$"
                error={errors.initialPayment?.message}
              />

              <FormInput
                id="numberOfPeriods"
                label="Number of Periods (n)"
                value={formData.numberOfPeriods}
                onChange={(value) => setValue('numberOfPeriods', value)}
                min={1}
                step={1}
                error={errors.numberOfPeriods?.message}
              />

              <FormInput
                id="interestRate"
                label="Interest Rate per Period (i)"
                value={formData.interestRate}
                onChange={(value) => setValue('interestRate', value)}
                min={0}
                step={0.1}
                suffix="%"
                error={errors.interestRate?.message}
              />

              <FormInput
                id="growthRate"
                label="Growth/Decline Rate (g)"
                value={formData.growthRate}
                onChange={(value) => setValue('growthRate', value)}
                min={-10}
                max={10}
                step={0.1}
                suffix="%"
                error={errors.growthRate?.message}
              />

              <div className="space-y-2">
                <Label htmlFor="annuityType">Annuity Type</Label>
                <Select
                  value={formData.annuityType}
                  onValueChange={(value) => setValue('annuityType', value as 'ordinary' | 'due')}
                >
                  <SelectTrigger id="annuityType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ordinary">Ordinary (End of Period)</SelectItem>
                    <SelectItem value="due">Due (Beginning of Period)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="calculationType">Calculation Type</Label>
                <Select
                  value={formData.calculationType}
                  onValueChange={(value) => setValue('calculationType', value as 'geometric' | 'arithmetic')}
                >
                  <SelectTrigger id="calculationType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="geometric">Geometric (Percentage Growth)</SelectItem>
                    <SelectItem value="arithmetic">Arithmetic (Constant Amount)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator className="md:col-span-3" />

              <div className="flex gap-2 col-span-3">
                <Button variant="outline" onClick={handleReset} className="flex-1">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button variant="outline" onClick={handleCopyResults} className="flex-1" disabled={!result}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Results
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default App;
