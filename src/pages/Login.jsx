import React from 'react';
import { Login as LoginComponent } from '../components';
import useDocumentTitle from '../hooks/useDocumentTitle';

function Login() {
  useDocumentTitle('Sign In');
  return (
    <div className="py-8 flex-1 flex items-center justify-center">
      <LoginComponent />
    </div>
  );
}

export default Login;
