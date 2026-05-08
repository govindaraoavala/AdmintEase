// ── Pagination ────────────────────────────────────────
export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ── Filters ───────────────────────────────────────────
export interface LeadsFilters extends Partial<PaginationParams> {
  status?: string;
  area?: string;
}

export interface PaymentsFilters extends Partial<PaginationParams> {
  method?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

// ── Mutation payloads ─────────────────────────────────
export interface CreateLeadPayload {
  parentName: string;
  phone: string;
  childName: string;
  childAge: number;
  area: string;
  pincode: string;
  assignedToName?: string;
}

export interface UpdateLeadPayload extends Partial<CreateLeadPayload> {
  status?: string;
}

export interface CreatePaymentPayload {
  studentName: string;
  parentPhone: string;
  amount: number;
  method: PaymentMethod;
}

// ── API Error ─────────────────────────────────────────
export interface ApiError {
  message: string;
  code?: string;
  field?: string;
  status?: number;
}

// ── Auth ──────────────────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  schoolId: string;
}

export interface SignupRequest {
  schoolName: string;
  adminName: string;
  email: string;
  phone: string;
  city: string;
  password: string;
}

export interface SignupResponse {
  token: string;
  schoolId: string;
  schoolName: string;
}

// ── API envelope ──────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// ── Dashboard ─────────────────────────────────────────
export interface RecentLead {
  id: number;
  parentName: string;
  phone: string;
  area: string;
  childAge: number;
  status: string;
  statusLabel: string;
  assignedToName: string;
}

export interface DashboardData {
  totalLeads: number;
  interestedLeads: number;
  appointmentsToday: number;
  admissionsConfirmed: number;
  recentLeads: RecentLead[];
}

// ── Leads ─────────────────────────────────────────────
export interface Lead {
  id: string;
  parentName: string;
  phone: string;
  childName: string;
  childAge: number;
  area: string;
  pincode: string;
  status: string;
  statusLabel: string;
  assignedToName: string;
  lastContacted: string;
  createdAt: string;
}

// ── Payments ──────────────────────────────────────────
export type PaymentMethod = 'UPI' | 'Card' | 'NetBanking';
export type PaymentStatus = 'SUCCESS' | 'PENDING' | 'REFUNDED' | 'FAILED';

export interface Payment {
  id: number;
  studentName: string;
  parentPhone: string;
  amount: number;
  amountFormatted: string;
  method: PaymentMethod;
  date: string;
  status: PaymentStatus;
}

export interface MonthlyCollection {
  month: string;
  amount: number;
}

export interface PaymentsData {
  transactions: Payment[];
  totalCollected: number;
  thisMonth: number;
  pending: number;
  refunded: number;
  monthlyData: MonthlyCollection[];
}
