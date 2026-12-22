import { z } from 'zod';

export const getEmployeeParamsSchema = z.object({
  id: z.uuid(),
});

export type GetEmployeeParams = z.infer<typeof getEmployeeParamsSchema>;
