import { api } from '@/src/utils/api/instance';

export interface GetLeadsResponse {
  id: string;
  name: string;
  phone: string;
  city: string;
  telegram: string;
  leadNumber: number;
  completed: boolean;
  createdAt: string;
}

export const getLeads = async () => api.get<GetLeadsResponse[]>('/requests');
