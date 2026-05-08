import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { DashboardData } from '../types';

export function useDashboard() {
  const schoolId = api.getSchoolId();

  return useQuery<DashboardData, Error>({
    queryKey: queryKeys.dashboard.all(schoolId!),
    queryFn: ({ signal }) =>
      axiosInstance.get(`/schools/${schoolId}/dashboard`, { signal }),
    enabled: !!schoolId,
  });
}
