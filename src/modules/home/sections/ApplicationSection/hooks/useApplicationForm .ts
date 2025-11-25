'use client';

import { useState } from 'react';

export interface FormDateUser {
  name: string;
  phone: string;
  city: string;
  telegram: string;
}

const initialFormState: FormDateUser = {
  name: '',
  phone: '',
  city: '',
  telegram: ''
};

export const useApplicationForm = () => {
  const [userFormData, setUserFormData] = useState<Partial<FormDateUser>>({});

  const formData: FormDateUser = {
    ...initialFormState,
    ...userFormData
  };

  const setField = <K extends keyof FormDateUser>(field: K, value: FormDateUser[K]) => {
    setUserFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const reset = () => {
    setUserFormData({});
  };

  return { formData, setField, reset };
};
