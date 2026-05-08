import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { Lead, CreateLeadPayload } from '../types';

type Context = { previous: unknown };

export function useCreateLead() {
  const queryClient = useQueryClient();
  const schoolId = api.getSchoolId()!;

  return useMutation<Lead, Error, CreateLeadPayload, Context>({
    mutationFn: (payload) =>
      axiosInstance.post(`/schools/${schoolId}/leads`, payload),

    onMutate: async (newLead) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.leads.all(schoolId) });
      const previous = queryClient.getQueryData(queryKeys.leads.list(schoolId));
      queryClient.setQueryData(queryKeys.leads.list(schoolId), (old: Lead[] = []) => [
        {
          ...newLead,
          id: `temp-${Date.now()}`,
          status: 'NEW',
          statusLabel: 'New',
          lastContacted: '',
          createdAt: new Date().toISOString(),
        } as Lead,
        ...old,
      ]);
      return { previous };
    },

    onError: (_err, _vars, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData(queryKeys.leads.list(schoolId), context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.all(schoolId) });
    },
  });
}
