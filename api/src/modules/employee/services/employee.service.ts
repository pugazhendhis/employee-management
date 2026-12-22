import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { createEmployee } from '../repositories/employee.repository';
import { GetEmployeesQueryDto } from '../dto/get-employees-query.dto';
import { getEmployees } from '../repositories/employee.repository';
import { getEmployeeById } from '../repositories/employee.repository';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';
import { updateEmployee } from '../repositories/employee.repository';
import { deleteEmployee } from '../repositories/employee.repository';

export async function createEmployeeService(
  createEmployeeDto: CreateEmployeeDto,
) {
  return createEmployee(createEmployeeDto);
}

export async function getEmployeesService(query: GetEmployeesQueryDto) {
  return getEmployees(query);
}

export async function getEmployeeByIdService(id: string) {
  return getEmployeeById(id);
}

export async function updateEmployeeService(
  id: string,
  employee: UpdateEmployeeDto,
) {
  return updateEmployee(id, employee);
}

export async function deleteEmployeeService(id: string) {
  await deleteEmployee(id);
}
