import React, { useEffect, useState } from 'react';
import { Container, PostForm, LoadingScreen } from '../components';
import appwriteService from '../appwrite/config';
import { useNavigate, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

function EditPost() {
  useDocumentTitle('Edit Publication');
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    if (slug) {
      setLoading(true);
      appwriteService
        .getPost(slug)
        .then((fetchedPost) => {
          if (!active) return;
          if (fetchedPost) {
            setPost(fetchedPost);
          } else {
            navigate('/');
          }
        })
        .catch(() => {
          if (active) navigate('/');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else {
      navigate('/');
    }

    return () => {
      active = false;
    };
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <LoadingScreen fullscreen={false} message="Loading article editor..." />
      </div>
    );
  }

  return post ? (
    <div className="pt-16 pb-20 sm:pt-20 sm:pb-24 flex-1">
      <Container>
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] text-[12px] font-medium uppercase tracking-wider mb-3">
            Editor
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em]">
            Edit Post: {post.title}
          </h1>
          <p className="text-[16px] text-[#6e6e73] dark:text-[#a1a1a6] mt-1.5 font-normal tracking-[-0.015em]">
            Update content, revise cover image, or adjust visibility status.
          </p>
        </div>
        <PostForm post={post} />
      </Container>
    </div>
  ) : null;
}

export default EditPost;
