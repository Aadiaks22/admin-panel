export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'Super Admin' | 'Service Engineer';
  status: 'Active' | 'Inactive';
  createdDate: Date;
  updatedDate?: Date;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  role: 'Super Admin' | 'Service Engineer';
  status: 'Active' | 'Inactive';
}

export interface UpdateUserRequest {
  id: string;
  name?: string;
  email?: string;
  password?: string;
  role?: 'Super Admin' | 'Service Engineer';
  status?: 'Active' | 'Inactive';
}

export interface UserResponse {
  success: boolean;
  message: string;
  data?: User | User[];
  error?: string;
}

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

//Solar Dashboard Data Modal
export interface SolarDashboardCounts {
  totalRegisteredSites: number;
  totalLatestProductRecords: number;
  activeSiteCount: number;
  inactiveSiteCount: number;
  installationCapacity: number;
  todayGeneration: number;
  dailyGeneration: number;
  lifetimeGeneration: number;
}

export interface EastmanSolarDashboardV2Data {
  counts: SolarDashboardCounts;
  modelData: {
    CountModel: number;
    Phase: string;
  }[];
}
