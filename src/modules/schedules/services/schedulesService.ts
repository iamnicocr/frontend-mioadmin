import { apiClient } from "@/lib/api";
import { CreateScheduleDto, Schedule, UpdateScheduleDto } from "@/types/api";

export const schedulesService = {
  getAll: () => apiClient.get<Schedule[]>("/api/schedules"),
  getById: (id: number) => apiClient.get<Schedule>(`/api/schedules/${id}`),
  create: (data: CreateScheduleDto) => apiClient.post<Schedule>("/api/schedules", data),
  update: (id: number, data: UpdateScheduleDto) => apiClient.patch<Schedule>(`/api/schedules/${id}`, data),
  delete: (id: number) => apiClient.delete<void>(`/api/schedules/${id}`),
};
