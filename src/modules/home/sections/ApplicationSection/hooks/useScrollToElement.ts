import { useEffect } from 'react';

export const useScrollToElement = (id: string, options?: ScrollIntoViewOptions) => {
  useEffect(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', ...options });
    }
  }, [id, options]);
};
