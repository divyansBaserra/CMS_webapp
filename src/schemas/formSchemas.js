import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address (e.g. name@domain.com).'),
  password: z
    .string()
    .min(1, 'Password is required.')
    .min(8, 'Password must be at least 8 characters.'),
});

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Full name is required.')
    .min(2, 'Name must be at least 2 characters.')
    .max(60, 'Name must be under 60 characters.')
    .regex(/^[a-zA-Z\s.'-]+$/, 'Name should only contain letters and standard punctuation.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address (e.g. name@domain.com).'),
  password: z
    .string()
    .min(1, 'Password is required.')
    .min(8, 'Password must be at least 8 characters.')
    .regex(/[A-Za-z]/, 'Password must contain at least one letter.')
    .regex(/[0-9]/, 'Password must contain at least one number.'),
});

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Publication title is required.')
    .min(3, 'Title must be at least 3 characters.')
    .max(120, 'Title cannot exceed 120 characters.'),
  slug: z
    .string()
    .trim()
    .min(1, 'URL slug is required.')
    .max(36, 'Slug cannot exceed 36 characters (Appwrite document ID limit).')
    .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.'),
  content: z
    .string()
    .min(1, 'Article content is required.')
    .refine((val) => {
      // Strip HTML tags to ensure substantive text
      const stripped = val.replace(/<[^>]*>?/gm, '').trim();
      return stripped.length >= 10;
    }, {
      message: 'Article content must contain at least 10 characters of readable text.',
    }),
  status: z.enum(['active', 'inactive'], {
    errorMap: () => ({ message: 'Status must be either active or inactive.' }),
  }),
});

export const supportSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Your name is required.')
    .min(2, 'Name must be at least 2 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(1, 'Subject is required.')
    .min(3, 'Subject must be at least 3 characters.')
    .max(100, 'Subject cannot exceed 100 characters.'),
  message: z
    .string()
    .trim()
    .min(1, 'Inquiry message is required.')
    .min(15, 'Please provide at least 15 characters describing your technical request.')
    .max(2000, 'Message cannot exceed 2000 characters.'),
});
