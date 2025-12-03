import { z } from 'zod';

export const annuityFormSchema = z.object({
  initialPayment: z
    .number({
      message: 'Initial payment must be a number',
    })
    .min(0.01, { message: 'Initial payment must be greater than 0' }),
  
  numberOfPeriods: z
    .number({
      message: 'Number of periods must be a number',
    })
    .int({ message: 'Number of periods must be an integer' })
    .min(1, { message: 'Number of periods must be at least 1' }),
  
  interestRate: z
    .number({
      message: 'Interest rate must be a number',
    })
    .min(0, { message: 'Interest rate must be at least 0%' }),
  
  growthRate: z
    .number({
      message: 'Growth rate must be a number',
    })
    .min(-10, { message: 'Growth rate must be at least -10%' })
    .max(10, { message: 'Growth rate must not exceed 10%' }),
  
  annuityType: z.enum(['ordinary', 'due'], {
    message: 'Invalid annuity type',
  }),
  
  calculationType: z.enum(['geometric', 'arithmetic'], {
    message: 'Invalid calculation type',
  }),
  
  valueType: z.enum(['present', 'future'], {
    message: 'Invalid value type',
  }),
});

export type AnnuityFormData = z.infer<typeof annuityFormSchema>;

export const defaultFormValues: AnnuityFormData = {
  initialPayment: 1000,
  numberOfPeriods: 10,
  interestRate: 5,
  growthRate: 0,
  annuityType: 'ordinary',
  calculationType: 'arithmetic',
  valueType: 'present',
};

