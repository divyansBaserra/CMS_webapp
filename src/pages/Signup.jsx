import React from 'react';
import { Signup as SignupComponent } from '../components';
import useDocumentTitle from '../hooks/useDocumentTitle';

function Signup() {
  useDocumentTitle('Create Account');
  return (
    <div className="py-8 flex-1 flex items-center justify-center">
      <SignupComponent />
    </div>
  );
}

export default Signup;
