import React from 'react';
import { Container, PostForm } from '../components';
import useDocumentTitle from '../hooks/useDocumentTitle';

function AddPost() {
  useDocumentTitle('New Publication');
  return (
    <div className="pt-16 pb-20 sm:pt-20 sm:pb-24 flex-1">
      <Container>
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] text-[12px] font-medium uppercase tracking-wider mb-3">
            Creator Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em]">
            Create New Post
          </h1>
          <p className="text-[16px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1.5 font-normal tracking-[-0.015em]">
            Compose and publish a new story or article to the CMS repository.
          </p>
        </div>
        <PostForm />
      </Container>
    </div>
  );
}

export default AddPost;
