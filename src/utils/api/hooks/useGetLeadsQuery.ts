import { useQuery } from '@tanstack/react-query';
import { getLeads } from '@/src/utils/api/requests/getLeads';

export const useGetLeadsQuery = () =>
  useQuery({
    queryKey: ['getLeads'],
    queryFn: () => getLeads()
  });
