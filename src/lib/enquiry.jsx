import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const EnquiryContext = createContext(null);

/** Lets any button on the page open the trip form with details already filled in. */
export function EnquiryProvider({ children }) {
  const [prefill, setPrefill] = useState(null);

  const enquire = useCallback((details = {}) => {
    setPrefill({ ...details, key: Date.now() });
    document.getElementById('plan')?.scrollIntoView();
    document.getElementById('plan-heading')?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(() => ({ prefill, enquire }), [prefill, enquire]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export const useEnquiry = () => useContext(EnquiryContext);
