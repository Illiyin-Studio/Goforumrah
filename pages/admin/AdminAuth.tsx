import { useRouter } from 'next/router';
import { useEffect, useContext } from 'react';
import StateContext from '@/components/context/StateContext';

const AdminAuth = (WrappedComponent) => {
  const AdminAuthComponent = (props) => {
    const router = useRouter();
    const { loggedIn } = useContext(StateContext);

    useEffect(() => {
      if (!loggedIn) {
        window.location.href = '/admin/login'; // Redirect to the login page if not logged in
      }
    }, [loggedIn, router]);

    if (!loggedIn) {
      return null; // Render nothing if not logged in
    }

    return <WrappedComponent {...props} />;
  };

  return AdminAuthComponent;
};

export default AdminAuth;
