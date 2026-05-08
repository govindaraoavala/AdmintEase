import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { Payment, CreatePaymentPayload } from '../types';

export function useCreatePayment() {
  const queryClient = useQueryClient();
  const schoolId = api.getSchoolId()!;

  return useMutation<Payment, Error, CreatePaymentPayload>({
    mutationFn: (payload) =>
      axiosInstance.post(`/schools/${schoolId}/payments`, payload),

    // No optimistic update — financial data must confirm from server first
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.payments.all(schoolId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all(schoolId) });
    },
  });
}
