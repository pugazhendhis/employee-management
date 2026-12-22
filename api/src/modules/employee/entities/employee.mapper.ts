import { Employee } from './employee.entity';
import { EmployeeStatus } from '../types/employee-status';

type EmployeeRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  status: EmployeeStatus;
  created_at: Date;
  updated_at: Date;
};

export function toEmployee(row: EmployeeRow): Employee {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
