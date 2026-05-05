import { apiClient } from "@/lib/api";
import { CreateEmployeeDto, Employee, UpdateEmployeeDto } from "@/types/api";

export const employeesService = {
  getAll: () => apiClient.get<Employee[]>("/api/employees"),
  getById: (id: number) => apiClient.get<Employee>(`/api/employees/${id}`),
  create: (data: CreateEmployeeDto) => apiClient.post<Employee>("/api/employees", data),
  update: (id: number, data: UpdateEmployeeDto) => apiClient.patch<Employee>(`/api/employees/${id}`, data),
  delete: (id: number) => apiClient.delete<void>(`/api/employees/${id}`),
};
