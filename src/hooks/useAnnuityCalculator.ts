import { useState, useEffect } from 'react';
import type { AnnuityFormData } from '@/lib/schemas';
import { calculateAnnuity, type AnnuityResult, type AnnuityInputs } from '@/lib/calculations';

export function useAnnuityCalculator(formData: AnnuityFormData) {
  const [result, setResult] = useState<AnnuityResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const inputs: AnnuityInputs = {
        initialPayment: formData.initialPayment,
        numberOfPeriods: formData.numberOfPeriods,
        interestRate: formData.interestRate / 100,
        growthRate: formData.growthRate / 100,
        annuityType: formData.annuityType,
        calculationType: formData.calculationType,
        valueType: formData.valueType,
      };

      if (inputs.calculationType === 'arithmetic' && Math.abs(inputs.interestRate) < 0.0001) {
        setError('Interest rate cannot be zero for arithmetic annuities');
        setResult(null);
        return;
      }

      const calculatedResult = calculateAnnuity(inputs);
      setResult(calculatedResult);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during calculation');
      setResult(null);
    }
  }, [
    formData.initialPayment,
    formData.numberOfPeriods,
    formData.interestRate,
    formData.growthRate,
    formData.annuityType,
    formData.calculationType,
    formData.valueType,
  ]);

  return { result, error };
}

