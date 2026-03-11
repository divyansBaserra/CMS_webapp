import Rect ,{useState,useEffect} from 'react';
import authServices from './appwrite/auth.js';
import useDispatch from 'react-redux';
import {header,footer} from './components/index.js';

import './App.css'

function App() {
  const[loading, setLoading] = useState(true);
  

 return !loading ? (<div className='min-h-screen flex flex-wrap content-between bg-grey-400'>
  <div className='w-full block'>
    <header/>
    <main>
      {/* <Outlet /> */}
    </main>
    <footer/>
  </div>
 </div>) : (<div>LOADING....</div>)
} 

export default App

