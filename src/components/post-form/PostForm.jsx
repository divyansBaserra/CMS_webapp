import React, { useCallback, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, RTE, Select, Callout } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { postSchema } from "../../schemas/formSchemas";
import { useToast } from "../../context/ToastContext";
import { formatRequestError } from "../../utils/requestGuard";

export default function PostForm({ post }) {
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [serverError, setServerError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(postSchema),
    mode: "onTouched",
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
  const watchedImage = watch("image");

  // Revoke object URL on change or unmount to avoid memory leaks
  React.useEffect(() => {
    if (watchedImage?.[0]) {
      const file = watchedImage[0];
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);
      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    } else {
      setImagePreview(null);
    }
  }, [watchedImage]);

  const submit = async (data) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setServerError("");
    try {
      if (post) {
        const file = data.image?.[0] ? await appwriteService.uploadFile(data.image[0]) : null;
        const previousImage = post.featuredImage;

        const dbPost = await appwriteService.updatePost(post.$id, {
          title: data.title,
          content: data.content,
          status: data.status,
          featuredImage: file ? file.$id : previousImage,
        });

        if (dbPost) {
          if (file && previousImage) {
            await appwriteService.deleteFile(previousImage);
          }
          toast.success("Publication changes saved successfully.", "Article Updated");
          navigate(`/post/${dbPost.$id}`);
        }
      } else {
        const file = data.image?.[0] ? await appwriteService.uploadFile(data.image[0]) : null;

        if (!file && !data.image?.[0]) {
          setServerError("Please select a featured cover image for your publication.");
          toast.error("A featured cover image is required.", "Missing Cover");
          return;
        }

        const fileId = file ? file.$id : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";
        const dbPost = await appwriteService.createPost({
          title: data.title,
          slug: data.slug,
          content: data.content,
          status: data.status,
          featuredImage: fileId,
          userId: userData?.$id || "local-author",
        });

        if (dbPost) {
          toast.success("Your article has been published to the distribution channel.", "Article Published");
          navigate(`/post/${dbPost.$id}`);
        }
      }
    } catch (err) {
      console.error("PostForm submission failed:", err);
      const msg = formatRequestError(err, "Failed to save publication. Please verify all fields.");
      setServerError(msg);
      toast.error(msg, "Publication Error");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s-]+/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 36);
    }
    return "";
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title" && !post) {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue, post]);

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 space-y-6 bg-white dark:bg-[#161618] p-6 sm:p-8 rounded-[22px] border border-black/[0.08] dark:border-white/[0.12] shadow-sm">
        {serverError && (
          <Callout
            variant="error"
            title="Notice"
            message={serverError}
            onDismiss={() => setServerError("")}
          />
        )}

        <Input
          label="Publication Title"
          placeholder="e.g. Getting Started with Modern Web Architecture"
          error={errors.title?.message}
          {...register("title")}
        />

        <Input
          label="URL Slug (Unique Identifier)"
          placeholder="getting-started-with-modern-web"
          helperText="Max 36 characters. Letters, numbers, and hyphens only."
          error={errors.slug?.message}
          {...register("slug")}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
          }}
        />

        <div className="text-left">
          <label className="inline-block mb-1.5 text-xs sm:text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] tracking-[-0.01em]">
            Article Body
          </label>
          <div className={`rounded-xl overflow-hidden border transition-all ${
            errors.content
              ? "border-[#ff3b30] dark:border-[#ff453a] ring-4 ring-[#ff3b30]/15"
              : "border-black/[0.1] dark:border-white/[0.15]"
          }`}>
            <RTE
              name="content"
              control={control}
              defaultValue={getValues("content")}
            />
          </div>
          {errors.content && (
            <p className="mt-1.5 text-xs text-[#ff3b30] dark:text-[#ff453a] flex items-center gap-1 font-normal tracking-[-0.01em]">
              <span>{errors.content.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="w-full lg:w-80 space-y-6">
        <div className="bg-white dark:bg-[#161618] p-6 sm:p-7 rounded-[22px] border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-6">
          <h3 className="text-base font-semibold text-[#1d1d1f] dark:text-white border-b border-black/[0.06] dark:border-white/[0.08] pb-3 tracking-[-0.015em]">
            Publishing Configuration
          </h3>

          <div className="space-y-2 text-left">
            <label className="inline-block text-xs sm:text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
              Featured Cover Image
            </label>
            <input
              type="file"
              accept="image/png, image/jpg, image/jpeg, image/gif, image/webp"
              className="w-full text-xs text-[#86868b] dark:text-[#a1a1a6] file:mr-3.5 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#0066cc]/10 dark:file:bg-[#2997ff]/20 file:text-[#0066cc] dark:file:text-[#2997ff] hover:file:bg-[#0066cc]/20 cursor-pointer"
              {...register("image")}
            />
          </div>

          {(imagePreview || post?.featuredImage) && (
            <div className="w-full rounded-[18px] overflow-hidden border border-black/[0.08] dark:border-white/[0.12] aspect-video bg-[#f5f5f7] dark:bg-[#222225] relative">
              <img
                src={imagePreview || appwriteService.getFilePreview(post.featuredImage)}
                alt={post?.title || "Cover preview"}
                className="w-full h-full object-cover"
              />
              {imagePreview && (
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-md">
                  New Selection
                </span>
              )}
            </div>
          )}

          <Select
            options={["active", "inactive"]}
            label="Visibility Channel"
            {...register("status")}
          />

          <Button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-full font-semibold text-[14px]"
          >
            {submitting ? "Publishing..." : post ? "Update Publication" : "Publish Article"}
          </Button>
        </div>
      </div>
    </form>
  );
}
