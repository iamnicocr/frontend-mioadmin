import { apiClient } from "@/lib/api";
import { CreateRouteDto, Route, UpdateRouteDto } from "@/types/api";

export const routesService = {
  getAll: () => apiClient.get<Route[]>("/api/routes"),
  getById: (id: number) => apiClient.get<Route>(`/api/routes/${id}`),
  create: (data: CreateRouteDto) => apiClient.post<Route>("/api/routes", data),
  update: (id: number, data: UpdateRouteDto) => apiClient.patch<Route>(`/api/routes/${id}`, data),
  delete: (id: number) => apiClient.delete<void>(`/api/routes/${id}`),
};
