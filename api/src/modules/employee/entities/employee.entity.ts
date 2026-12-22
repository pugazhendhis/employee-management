import { EmployeeStatus } from '../types/employee-status';
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: EmployeeStatus;
  createdAt: Date;
  updatedAt: Date;
}
