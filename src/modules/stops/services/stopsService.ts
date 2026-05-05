import { apiClient } from "@/lib/api";
import { CreateStopDto, Stop, UpdateStopDto } from "@/types/api";

export const stopsService = {
  getAll: () => apiClient.get<Stop[]>("/api/stops"),
  getById: (id: number) => apiClient.get<Stop>(`/api/stops/${id}`),
  create: (data: CreateStopDto) => apiClient.post<Stop>("/api/stops", data),
  update: (id: number, data: UpdateStopDto) => apiClient.patch<Stop>(`/api/stops/${id}`, data),
  delete: (id: number) => apiClient.delete<void>(`/api/stops/${id}`),
};
