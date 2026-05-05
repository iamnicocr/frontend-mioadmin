export interface Employee {
  id: number;
  name: string;
  position: string;
  age: number;
  username: string;
  salary: number;
  routes?: Route[];
}

export interface CreateEmployeeDto {
  name: string;
  position: string;
  age: number;
  username: string;
  salary: number;
}

export interface UpdateEmployeeDto {
  name?: string;
  position?: string;
  age?: number;
  username?: string;
  salary?: number;
}

export interface Stop {
  id: number;
  name: string;
  routes?: Route[];
}

export interface CreateStopDto {
  name: string;
}

export interface UpdateStopDto {
  name?: string;
}

export interface Route {
  id: number;
  name: string;
  employee: Employee;
  stops: Stop[];
  schedule?: Schedule | null;
}

export interface CreateRouteDto {
  name: string;
  employeeId: number;
  stopIds: number[];
}

export interface UpdateRouteDto {
  name?: string;
  employeeId?: number;
  stopIds?: number[];
}

export interface Schedule {
  id: number;
  timeRange: string;
  dayRange: string;
  route: Route;
}

export interface CreateScheduleDto {
  timeRange: string;
  dayRange: string;
  routeId: number;
}

export interface UpdateScheduleDto {
  timeRange?: string;
  dayRange?: string;
  routeId?: number;
}
