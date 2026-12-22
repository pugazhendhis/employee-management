import { z } from 'zod';
import { EMPLOYEE_STATUS } from '../types/employee-status';

export const createEmployeeSchema = z.object({
  firstName: z.string().trim().min(1).max(100),

  lastName: z.string().trim().min(1).max(100),

  email: z.email().trim(),

  phone: z.string().trim().optional(),
  status: z
    .enum([
      EMPLOYEE_STATUS.ACTIVE,
      EMPLOYEE_STATUS.INACTIVE,
      EMPLOYEE_STATUS.SUSPENDED,
    ])
    .optional(),
});

export type CreateEmployeeRequest = z.infer<typeof createEmployeeSchema>;
