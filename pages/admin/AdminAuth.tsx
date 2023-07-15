import { useRouter } from 'next/router';
import { useEffect, useContext } from 'react';
import StateContext from '@/components/context/StateContext';

const AdminAuth = (WrappedComponent) => {
  const AdminAuthComponent = (props) => {
    const router = useRouter();
    const { loggedIn } = useContext(StateContext);
    
    useEffect(() => {
      const userData = localStorage.getItem('userData');
      if (!userData) {
        router.replace('/admin/login'); // Redirect to /admin/login if not yet logged in
      }
    }, []);

    if (typeof loggedIn === 'undefined') {
      // You can show a loading state or a login prompt here
      return <div>Loading...</div>;
    }

    return <WrappedComponent {...props} />;
  };

  return AdminAuthComponent;
};

export default AdminAuth;
