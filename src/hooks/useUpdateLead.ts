import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { Lead, UpdateLeadPayload } from '../types';

type Context = { previousList: unknown };

export function useUpdateLead() {
  const queryClient = useQueryClient();
  const schoolId = api.getSchoolId()!;

  return useMutation<Lead, Error, { id: string; payload: UpdateLeadPayload }, Context>({
    mutationFn: ({ id, payload }) =>
      axiosInstance.patch(`/schools/${schoolId}/leads/${id}`, payload),

    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.leads.all(schoolId) });
      const previousList = queryClient.getQueryData(queryKeys.leads.list(schoolId));
      queryClient.setQueryData(queryKeys.leads.list(schoolId), (old: Lead[] = []) =>
        old.map(l => l.id === id ? { ...l, ...payload } : l)
      );
      return { previousList };
    },

    onError: (_err, _vars, context) => {
      if (context?.previousList !== undefined) {
        queryClient.setQueryData(queryKeys.leads.list(schoolId), context.previousList);
      }
    },

    onSettled: (_data, _err, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.all(schoolId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.leads.detail(schoolId, id) });
    },
  });
}
