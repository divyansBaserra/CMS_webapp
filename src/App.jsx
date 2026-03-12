import Rect, { useState, useEffect } from 'react';
import authServices from './appwrite/auth.js';
import {useDispatch} from 'react-redux';  
import { Header, Footer } from './components';
import { Outlet } from 'react-router-dom';
import { login, logout } from './storage/authSlice.js'



function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authServices.getCurrentUser()  // current user kon hai
      .then((user) => {
        if (user) {
          dispatch(login({ user }));
        }
        else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, [])


  return !loading ? (<div className='min-h-screen flex flex-wrap content-between bg-grey-400'>
    <div className='w-full block'>
      <Header />
      <main>
        {/* <Outlet /> */}
      </main>
      <Footer />
    </div>
  </div>) : (<div>LOADING....</div>)
}

export default App

