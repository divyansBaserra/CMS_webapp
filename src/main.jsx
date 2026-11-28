import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Provider } from 'react-redux';
import store from './store/store.js';
import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import { AuthLayout, DashboardWorkspace, ErrorPage, ErrorBoundary } from './components/index.js';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import AllPosts from './pages/AllPosts.jsx';
import AddPost from './pages/AddPost.jsx';
import EditPost from './pages/EditPost.jsx';
import Post from './pages/Post.jsx';
import About from './pages/About.jsx';
import Support from './pages/Support.jsx';
import Features from './pages/Features.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/features',
        element: <Features />,
      },
      {
        path: '/support',
        element: <Support />,
      },
      {
        path: '/dashboard',
        element: <DashboardWorkspace />,
      },
      {
        path: '/login',
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        ),
      },
      {
        path: '/signup',
        element: (
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        ),
      },
      {
        path: '/all-posts',
        element: (
          <AuthLayout authentication>
            <AllPosts />
          </AuthLayout>
        ),
      },
      {
        path: '/add-post',
        element: (
          <AuthLayout authentication>
            <AddPost />
          </AuthLayout>
        ),
      },
      {
        path: '/edit-post/:slug',
        element: (
          <AuthLayout authentication>
            <EditPost />
          </AuthLayout>
        ),
      },
      {
        path: '/post/:slug',
        element: <Post />,
      },
      // Convenience aliases & shorthand redirects
      {
        path: '/lo',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/log',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/signin',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/sign-in',
        element: <Navigate to="/login" replace />,
      },
      {
        path: '/register',
        element: <Navigate to="/signup" replace />,
      },
      {
        path: '/sign-up',
        element: <Navigate to="/signup" replace />,
      },
      {
        path: '/posts',
        element: <Navigate to="/all-posts" replace />,
      },
      {
        path: '*',
        element: <ErrorPage is404 />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  </React.StrictMode>
);
