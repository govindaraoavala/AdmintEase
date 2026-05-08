import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { PaymentsData, PaymentsFilters } from '../types';

export function usePayments(filters: PaymentsFilters = {}) {
  const schoolId = api.getSchoolId();
  const { method, status, dateFrom, dateTo } = filters;

  return useQuery<PaymentsData, Error>({
    queryKey: queryKeys.payments.list(schoolId!, filters),
    queryFn: ({ signal }) => {
      const params: Record<string, string> = { schoolId };
      if (method && method !== 'All Methods') params.method = method;
      if (status && status !== 'All Status') params.status = status;
      if (dateFrom) params.dateFrom = dateFrom;
      if (dateTo) params.dateTo = dateTo;
      return axiosInstance.get(`/payments`, { params, signal });
    },
    enabled: !!schoolId,
  });
}
