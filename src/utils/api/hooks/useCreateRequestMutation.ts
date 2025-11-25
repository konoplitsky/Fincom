import { useMutation } from '@tanstack/react-query';
import { createRequest, CreateRequestDto } from '@/src/utils/api/requests/createRequest';
import { RequestConfig } from '@siberiacancode/fetches';

export const useCreateRequestMutation = (config?: RequestConfig) =>
  useMutation({
    mutationKey: ['createRequest'],
    mutationFn: (dto: CreateRequestDto) => createRequest(dto, config)
  });
