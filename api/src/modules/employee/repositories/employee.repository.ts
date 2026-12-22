import { DatabaseError } from 'pg';
import pool from '../../../database/pool';
import AppError from '../../../errors/AppError';
import { PaginatedResponse } from '../../../shared/pagination/paginated-response';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { GetEmployeesQueryDto } from '../dto/get-employees-query.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';
import { Employee } from '../entities/employee.entity';
import { toEmployee } from '../entities/employee.mapper';

export async function createEmployee(employee: CreateEmployeeDto) {
  const query = `
    INSERT INTO employees (
      first_name,
      last_name,
      email,
      phone
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const values = [
    employee.firstName,
    employee.lastName,
    employee.email,
    employee.phone ?? null,
  ];

  try {
    const { rows } = await pool.query(query, values);

    return toEmployee(rows[0]);
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23505') {
      throw new AppError(409, 'Employee with this email already exists');
    }

    throw error;
  }
}

export async function getEmployees(
  query: GetEmployeesQueryDto,
): Promise<PaginatedResponse<Employee>> {
  const offset = (query.page - 1) * query.limit;

  const [{ rows: employeeRows }, { rows: countRows }] = await Promise.all([
    pool.query(
      `
      SELECT *
      FROM employees
      WHERE deleted_at IS NULL
      ORDER BY created_at DESC
      LIMIT $1 OFFSET $2
      `,
      [query.limit, offset],
    ),
    pool.query(
      `
      SELECT COUNT(*) AS total
      FROM employees
      WHERE deleted_at IS NULL
      `,
    ),
  ]);

  const total = Number(countRows[0].total);

  return {
    data: employeeRows.map(toEmployee),
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function getEmployeeById(id: string): Promise<Employee> {
  const { rows } = await pool.query(
    `
      SELECT *
      FROM employees
      WHERE id = $1
        AND deleted_at IS NULL
    `,
    [id],
  );

  if (!rows.length) {
    throw new AppError(404, 'Employee not found');
  }

  return toEmployee(rows[0]);
}

export async function updateEmployee(
  id: string,
  employee: UpdateEmployeeDto,
): Promise<Employee> {
  const updates: string[] = [];
  const values: unknown[] = [];

  const columnMap: Record<keyof UpdateEmployeeDto, string> = {
    firstName: 'first_name',
    lastName: 'last_name',
    email: 'email',
    phone: 'phone',
    status: 'status',
  };

  for (const [key, value] of Object.entries(employee)) {
    if (value !== undefined) {
      updates.push(
        `${columnMap[key as keyof UpdateEmployeeDto]} = $${values.length + 1}`,
      );
      values.push(value);
    }
  }

  updates.push('updated_at = CURRENT_TIMESTAMP');

  values.push(id);

  const query = `
    UPDATE employees
    SET ${updates.join(', ')}
    WHERE id = $${values.length}
      AND deleted_at IS NULL
    RETURNING *;
  `;

  try {
    const { rows } = await pool.query(query, values);

    if (!rows.length) {
      throw new AppError(404, 'Employee not found');
    }

    return toEmployee(rows[0]);
  } catch (error) {
    if (error instanceof DatabaseError && error.code === '23505') {
      throw new AppError(409, 'Employee with this email already exists');
    }

    throw error;
  }
}

export async function deleteEmployee(id: string): Promise<void> {
  const { rowCount } = await pool.query(
    `
      UPDATE employees
      SET
        deleted_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
        AND deleted_at IS NULL
    `,
    [id],
  );

  if (!rowCount) {
    throw new AppError(404, 'Employee not found');
  }
}
