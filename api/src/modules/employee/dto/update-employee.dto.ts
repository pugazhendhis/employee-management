import { EmployeeStatus } from '../types/employee-status';

export interface UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  status?: EmployeeStatus;
}
