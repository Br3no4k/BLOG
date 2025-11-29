import { useState, ChangeEvent, FormEvent } from 'react';

export interface FormState {
  [key: string]: string;
}

export interface UseFormReturn {
  form: FormState;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  resetForm: () => void;
  setForm: (newForm: FormState) => void;
}

export const useForm = (initialState: FormState = {}): UseFormReturn => {
  const [form, setForm] = useState<FormState>(initialState);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialState);
  };

  return {
    form,
    onChange,
    resetForm,
    setForm,
  };
};

