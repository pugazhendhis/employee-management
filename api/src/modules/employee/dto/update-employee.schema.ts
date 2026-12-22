import { z } from 'zod';
import { EMPLOYEE_STATUS } from '../types/employee-status';

export const updateEmployeeSchema = z
  .object({
    firstName: z.string().trim().min(1).max(100).optional(),

    lastName: z.string().trim().min(1).max(100).optional(),

    email: z.email().trim().optional(),

    phone: z.string().trim().optional(),

    status: z
      .enum([
        EMPLOYEE_STATUS.ACTIVE,
        EMPLOYEE_STATUS.INACTIVE,
        EMPLOYEE_STATUS.SUSPENDED,
      ])
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

export type UpdateEmployeeRequest = z.infer<typeof updateEmployeeSchema>;
