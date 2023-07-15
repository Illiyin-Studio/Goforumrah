import React, { useContext, useEffect } from 'react';
import DispatchContext from '@/components/context/DispatchContext';
import { useRouter } from 'next/router';

const Logout = () => {
  const appDispatch = useContext(DispatchContext);
  const router = useRouter();

  useEffect(() => {
    // Clear authentication data and redirect to login
    appDispatch({ type: 'logout' });
    localStorage.removeItem('userData');
    router.push('/admin/login');
  }, [appDispatch, router]);

  return <div>Logging out...</div>;
};

export default Logout;
