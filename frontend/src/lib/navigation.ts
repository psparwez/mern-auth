import type { To, NavigateOptions } from 'react-router-dom';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export let navigate = (to: To, options?: NavigateOptions) => {
  console.warn('Navigate function not set yet!', to);
};

export const setNavigate = (fn: (to: To, options?: NavigateOptions) => void) => {
  navigate = fn;
};
