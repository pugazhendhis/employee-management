import { NextFunction, Request, Response } from 'express';
import { createEmployeeService } from '../services/employee.service';
import { createEmployeeSchema } from '../dto/create-employee.schema';
import { getEmployeesQuerySchema } from '../dto/get-employees-query.schema';
import { getEmployeesService } from '../services/employee.service';
import { getEmployeeParamsSchema } from '../dto/get-employee-params.schema';
import { getEmployeeByIdService } from '../services/employee.service';
import { updateEmployeeSchema } from '../dto/update-employee.schema';
import { updateEmployeeService } from '../services/employee.service';
import { deleteEmployeeService } from '../services/employee.service';

export async function createEmployeeController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const request = createEmployeeSchema.parse(req.body);
    const employee = await createEmployeeService(request);

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
}

export async function getEmployeesController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const query = getEmployeesQuerySchema.parse(req.query);

    const employees = await getEmployeesService(query);

    res.json(employees);
  } catch (error) {
    next(error);
  }
}

export async function getEmployeeByIdController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = getEmployeeParamsSchema.parse(req.params);

    const employee = await getEmployeeByIdService(id);

    res.json(employee);
  } catch (error) {
    next(error);
  }
}

export async function updateEmployeeController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = getEmployeeParamsSchema.parse(req.params);
    const body = updateEmployeeSchema.parse(req.body);

    const employee = await updateEmployeeService(id, body);

    res.json(employee);
  } catch (error) {
    next(error);
  }
}

export async function deleteEmployeeController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { id } = getEmployeeParamsSchema.parse(req.params);

    await deleteEmployeeService(id);

    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
}
