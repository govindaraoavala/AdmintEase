import { useQuery, keepPreviousData } from '@tanstack/react-query';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import { queryKeys } from '../services/queryKeys';
import type { Lead, PaginatedResponse, LeadsFilters } from '../types';

const DEFAULT_PAGE_SIZE = 8;

function normalizePage(raw: unknown, page: number, pageSize: number): PaginatedResponse<Lead> {
  if (Array.isArray(raw)) {
    // Backend returns a plain array — wrap it in a PaginatedResponse shape
    const items = raw as Lead[];
    return { items, total: items.length, page, pageSize, totalPages: Math.max(1, Math.ceil(items.length / pageSize)) };
  }
  return raw as PaginatedResponse<Lead>;
}

export function useLeads(filters: LeadsFilters = {}) {
  const schoolId = api.getSchoolId();
  const { status, area, page = 1, pageSize = DEFAULT_PAGE_SIZE } = filters;

  return useQuery<PaginatedResponse<Lead>, Error>({
    queryKey: queryKeys.leads.list(schoolId!, filters),
    queryFn: async ({ signal }) => {
      const params: Record<string, string | number> = { page, pageSize };
      if (status && status !== 'All Status') params.status = status.replace(' ', '_');
      if (area && area !== 'All Areas') params.area = area;
      // TODO: migrate to /schools/{schoolId}/leads once backend supports it
      params.schoolId = schoolId as string;
      const raw = await axiosInstance.get('/leads', { params, signal });
      return normalizePage(raw, page, pageSize);
    },
    enabled: !!schoolId,
    placeholderData: keepPreviousData,
  });
}
