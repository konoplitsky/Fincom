import type { RequestOptions } from '@siberiacancode/fetches';
import { FormDateUser } from '@/src/modules/home/sections/ApplicationSection/hooks/useApplicationForm ';
import { api } from '@/src/utils/api/instance';

export type CreateRequestDto = FormDateUser;

export const createRequest = (dto: CreateRequestDto, config?: RequestOptions) => {
  return api.post<FormData>('/requests', dto, config);
};
