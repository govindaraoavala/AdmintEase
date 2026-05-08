import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { Lead } from '../types';

type Context = { previous: unknown };

export function useDeleteLead() {
  const queryClient = useQueryClient();
  const schoolId = api.getSchoolId()!;

  return useMutation<void, Error, string, Context>({
    mutationFn: (id) =>
      axiosInstance.delete(`/schools/${schoolId}/leads/${id}`),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.leads.all(schoolId) });
      const previous = queryClient.getQueryData(queryKeys.leads.list(schoolId));
      queryClient.setQueryData(queryKeys.leads.list(schoolId), (old: Lead[] = []) =>
        old.filter(l => l.id !== id)
      );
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
