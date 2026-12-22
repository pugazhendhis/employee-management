import { Router } from 'express';
import {
  createEmployeeController,
  getEmployeesController,
  getEmployeeByIdController,
  updateEmployeeController,
  deleteEmployeeController,
} from '../controllers/employee.controller';

const employeeRouter = Router();

employeeRouter.get('/', getEmployeesController);
employeeRouter.get('/:id', getEmployeeByIdController);
employeeRouter.post('/', createEmployeeController);
employeeRouter.put('/:id', updateEmployeeController);
employeeRouter.delete('/:id', deleteEmployeeController);

export default employeeRouter;
