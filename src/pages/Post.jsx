import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container, LoadingScreen, ErrorPage } from "../components";
import parse from "html-react-parser";
import DOMPurify from "dompurify";
import { useSelector } from "react-redux";
import { useToast } from "../context/ToastContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { formatRequestError } from "../utils/requestGuard";

export default function Post() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const deletingRef = useRef(false);
  const { slug } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = Boolean(post && userData && post.userId === userData.$id);

  useDocumentTitle(post?.title || (loading ? "Loading..." : "Publication Not Found"));

  useEffect(() => {
    let active = true;

    if (slug) {
      setLoading(true);
      appwriteService
        .getPost(slug)
        .then((fetchedPost) => {
          if (!active) return;
          setPost(fetchedPost || null);
        })
        .catch(() => {
          if (!active) return;
          setPost(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else {
      setPost(null);
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [slug]);

  const deletePost = async () => {
    if (deletingRef.current) return;
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    deletingRef.current = true;
    setDeleting(true);
    try {
      const status = await appwriteService.deletePost(post.$id);
      if (status) {
        if (post.featuredImage) {
          await appwriteService.deleteFile(post.featuredImage);
        }
        toast.success("Publication was removed from repository.", "Post Deleted");
        navigate("/");
      } else {
        toast.error("Could not delete article. Please try again.", "Deletion Failed");
      }
    } catch (err) {
      toast.error(formatRequestError(err, "Could not delete article. Please try again."), "Deletion Failed");
    } finally {
      deletingRef.current = false;
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <LoadingScreen fullscreen={false} message="Loading article..." />
      </div>
    );
  }

  if (!post) {
    return <ErrorPage is404 />;
  }

  return (
    <article className="pt-16 pb-20 sm:pt-20 sm:pb-24 flex-1">
      <Container className="max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/all-posts"
            className="inline-flex items-center gap-2 text-base font-medium text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white transition-colors"
          >
            <span>&larr;</span>
            <span>Back to all publications</span>
          </Link>

          {isAuthor && (
            <div className="flex items-center gap-2.5">
              <Link to={`/edit-post/${post.$id}`}>
                <Button
                  bgColor="bg-[#f5f5f7] hover:bg-black/[0.06] dark:bg-[#222225] dark:hover:bg-white/[0.1]"
                  textColor="text-[#1d1d1f] dark:text-[#f5f5f7]"
                  className="text-sm px-4.5 py-2 font-medium border border-black/[0.08] dark:border-white/[0.12] rounded-full active:scale-[0.97]"
                >
                  Edit Post
                </Button>
              </Link>
              <Button
                bgColor="bg-[#f5f5f7] hover:bg-[#ff3b30]/10 dark:bg-[#222225] dark:hover:bg-[#ff453a]/15"
                textColor="text-[#ff3b30] dark:text-[#ff453a]"
                onClick={deletePost}
                disabled={deleting}
                className="text-sm px-4.5 py-2 font-medium border border-black/[0.08] dark:border-white/[0.12] hover:border-[#ff3b30]/30 dark:hover:border-[#ff453a]/40 rounded-full active:scale-[0.97]"
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>
            </div>
          )}
        </div>

        {post.featuredImage && (
          <div className="w-full aspect-21/9 rounded-[22px] overflow-hidden bg-[#f5f5f7] dark:bg-[#222225] mb-8 border border-black/[0.08] dark:border-white/[0.12]">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.08] dark:border-white/[0.12] text-[13px] font-medium tracking-wide uppercase mb-4">
            <span>{post.status || "Published"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] leading-[1.12]">
            {post.title}
          </h1>
        </div>

        <div className="bg-white dark:bg-[#161618] p-8 sm:p-12 rounded-[22px] border border-black/[0.08] dark:border-white/[0.12] leading-[1.65] text-[#1d1d1f] dark:text-[#f5f5f7] text-[17px] space-y-4">
          {parse(DOMPurify.sanitize(post.content || ""))}
        </div>
      </Container>
    </article>
  );
}
