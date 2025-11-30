'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { useGetLeadsQuery } from '@/src/utils/api/hooks/useGetLeadsQuery';
import { formatDate } from '@/src/utils/helpers/formatDate';
import { GetLeadsResponse } from '@/src/utils/api/requests/getLeads';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb';

export const AdminTable = () => {
  const { data } = useGetLeadsQuery();
  const leads = data?.data || [];

  return (
    <div className='w-full h-screen p-9'>
      <div className='mb-6'>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href='/'>Лендинг</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Админка</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className='overflow-hidden rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Имя</TableHead>
              <TableHead>Телефон</TableHead>
              <TableHead>Город</TableHead>
              <TableHead>Telegram</TableHead>
              <TableHead>Lead #</TableHead>
              <TableHead>Выполнено</TableHead>
              <TableHead>Создана</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead: GetLeadsResponse) => (
              <TableRow key={lead.id}>
                <TableCell className='font-medium'>{lead.id}</TableCell>
                <TableCell>{lead.name}</TableCell>
                <TableCell>{lead.phone}</TableCell>
                <TableCell>{lead.city}</TableCell>
                <TableCell>{lead.telegram}</TableCell>
                <TableCell>{lead.leadNumber}</TableCell>
                <TableCell>{lead.completed ? 'Да' : 'Нет'}</TableCell>
                <TableCell>{formatDate(lead.createdAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
