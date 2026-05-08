import type { LeadsFilters, PaymentsFilters } from '../types';

export const queryKeys = {
  dashboard: {
    all: (schoolId: string) => ['dashboard', schoolId] as const,
  },
  leads: {
    all: (schoolId: string) => ['leads', schoolId] as const,
    list: (schoolId: string, filters?: LeadsFilters) =>
      ['leads', schoolId, 'list', filters ?? {}] as const,
    detail: (schoolId: string, leadId: string) =>
      ['leads', schoolId, 'detail', leadId] as const,
  },
  payments: {
    all: (schoolId: string) => ['payments', schoolId] as const,
    list: (schoolId: string, filters?: PaymentsFilters) =>
      ['payments', schoolId, 'list', filters ?? {}] as const,
  },
};
