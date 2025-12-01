'use client';

import { Card, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { FormEvent, useId, useState } from 'react';
import { useRouter } from 'nextjs-toploader/app';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb';

export const LoginForm = () => {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const id = useId();

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ login, password })
    });

    if (res.ok) {
      router.push('/admin');
    } else {
      alert('Неверный логин или пароль');
    }
  }

  return (
    <div className='w-full h-screen flex flex-col items-center justify-center relative'>
      <div className='absolute top-8 w-full max-w-md px-6'>
        <Breadcrumb>
          <BreadcrumbList className='justify-center'>
            <BreadcrumbItem>
              <BreadcrumbLink href='/'>Лендинг</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Авторизация</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <Card className='w-full max-w-md p-6 shadow-xl'>
        <CardHeader className='text-center text-2xl font-bold text-gray-800'>
          Авторизация
        </CardHeader>

        <form onSubmit={handleLogin} className='space-y-6'>
          <Input
            placeholder='Логин'
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            className='h-12'
          />

          <div className='relative'>
            <Input
              id={id}
              type={isVisible ? 'text' : 'password'}
              placeholder='Пароль'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='h-12 pr-12'
            />
            <Button
              type='button'
              variant='ghost'
              size='icon'
              onClick={() => setIsVisible(!isVisible)}
              className='absolute right-0 top-0 h-full px-3 hover:bg-transparent cursor-pointer'
            >
              {isVisible ? <EyeOffIcon className='h-5 w-5' /> : <EyeIcon className='h-5 w-5' />}
            </Button>
          </div>

          <Button type='submit' className='w-full h-12 text-lg cursor-pointer'>
            Войти
          </Button>
        </form>
      </Card>
    </div>
  );
};
