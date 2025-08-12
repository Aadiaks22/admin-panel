import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { CreateUserRequest, UpdateUserRequest, UserListParams, UserResponse, SolarDashboardCounts, EastmanSolarDashboardV2Data } from '../../shared/models/user';
import { Observable } from 'rxjs/internal/Observable';
import { Injectable } from '@angular/core';
import { catchError, map, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = 'http://localhost:3000/api/users'; // JSON Server or real API
  loading$: any;

  constructor(private http: HttpClient) {}

  // For real API implementation
  getAllUsers(params: UserListParams = {}): Observable<UserResponse> {
    let httpParams = new HttpParams();

    if (params.page) httpParams = httpParams.set('page', params.page.toString());
    if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
    if (params.search) httpParams = httpParams.set('search', params.search);
    if (params.role) httpParams = httpParams.set('role', params.role);
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.sortBy) httpParams = httpParams.set('sortBy', params.sortBy);
    if (params.sortOrder) httpParams = httpParams.set('sortOrder', params.sortOrder);

    return this.http.get<UserResponse>(this.API_URL, { params: httpParams });
  }

  getUserStats(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.API_URL}/stats`);
  }

  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.API_URL}/${id}`);
  }

  createUser(userData: CreateUserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.API_URL, userData);
  }

  updateUser(userData: UpdateUserRequest): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.API_URL}/${userData.id}`, userData);
  }

  deleteUser(id: number): Observable<UserResponse> {
    return this.http.delete<UserResponse>(`${this.API_URL}/${id}`);
  }

  deleteUsers(id: number): Observable<UserResponse> {
    return this.http.delete<UserResponse>(`${this.API_URL}/${id}`);
  }

  getSolarDashboardData$(): Observable<EastmanSolarDashboardV2Data> {
    const url = 'http://localhost:3000/api/solar-dashboard'; // Use your backend proxy URL

    return this.http.get<{ success: string; response: any }>(url).pipe(
      map((res) => {
        if (res.success !== '1') {
          throw new Error('Invalid response from solar dashboard API');
        }

        const data = res.response;

        const counts: SolarDashboardCounts = {
          totalRegisteredSites: data.TotalSiteData?.[0]?.TotalRegisteredSites ?? 0,
          totalLatestProductRecords: data.TotalSyncedData?.[0]?.TotalLatestProductRecords ?? 0,
          activeSiteCount: data.TotalActiveLastonehour?.[0]?.ActiveSiteCount ?? 0,
          inactiveSiteCount: data.TotalInActiveLastonehour?.[0]?.InactiveSiteCount ?? 0,
          installationCapacity: data.TotalSyncedData?.[0]?.InstallationCapacity ?? 0,
          todayGeneration: data.TotalSyncedData?.[0]?.TodayGeneration ?? 0,
          dailyGeneration: data.TotalSyncedData?.[0]?.DailyGeneration ?? 0,
          lifetimeGeneration: data.TotalSyncedData?.[0]?.LifetimeGeneration ?? 0,
        };

        const modelData = data.ModelData ?? [];

        const formattedData: EastmanSolarDashboardV2Data = {
          counts,
          modelData,
        };

        return formattedData;
      }),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    return throwError(() => error);
  }
}
