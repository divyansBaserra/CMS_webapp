import React from 'react';
import { DashboardWorkspace } from '../components';
import useDocumentTitle from '../hooks/useDocumentTitle';

function AllPosts() {
  useDocumentTitle('Publications');
  return <DashboardWorkspace />;
}

export default AllPosts;
