import React from 'react';
import appwriteService from '../appwrite/config';
import { Link } from 'react-router-dom';

function PostCard({ $id, title, featuredImage }) {
  const imageUrl = featuredImage ? appwriteService.getFilePreview(featuredImage) : '';

  return (
    <Link to={`/post/${$id}`} className="block h-full group">
      <div className="h-full flex flex-col bg-white dark:bg-[#161618] rounded-[18px] border border-black/[0.08] dark:border-white/[0.12] overflow-hidden hover:border-black/[0.2] dark:hover:border-white/[0.25] transition-all duration-200">
        {/* Card Image Banner with concentric radius */}
        <div className="relative aspect-video w-full bg-[#f5f5f7] dark:bg-[#222225] overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 group-hover:scale-102 transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#86868b] dark:text-[#a1a1a6]">
              <svg className="w-8 h-8 stroke-current stroke-1.5 fill-none" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}

          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-md text-[12px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/[0.06] dark:border-white/[0.1]">
            Article
          </span>
        </div>

        {/* Content Details */}
        <div className="p-5 flex flex-col flex-1 justify-between">
          <h3 className="text-[17px] font-semibold text-[#1d1d1f] dark:text-white line-clamp-2 group-hover:text-[#0066cc] dark:group-hover:text-[#2997ff] transition-colors leading-[1.3] tracking-[-0.015em]">
            {title}
          </h3>

          <div className="mt-4 pt-3.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[14px] font-medium text-[#0066cc] dark:text-[#2997ff]">
            <span>Read full story &rarr;</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
