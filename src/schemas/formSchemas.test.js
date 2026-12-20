import { describe, it, expect } from 'vitest';
import { loginSchema, signupSchema, postSchema, supportSchema } from './formSchemas';

describe('formSchemas', () => {
  it('validates login credentials', () => {
    expect(
      loginSchema.safeParse({ email: 'user@example.com', password: 'password123' }).success
    ).toBe(true);

    expect(
      loginSchema.safeParse({ email: 'invalid-email', password: 'short' }).success
    ).toBe(false);
  });

  it('requires letter and number in signup password', () => {
    expect(
      signupSchema.safeParse({
        name: 'Alex Morgan',
        email: 'alex@example.com',
        password: 'password1',
      }).success
    ).toBe(true);

    expect(
      signupSchema.safeParse({
        name: 'Alex Morgan',
        email: 'alex@example.com',
        password: 'onlyletters',
      }).success
    ).toBe(false);
  });

  it('enforces Appwrite 36-char slug limit and strips HTML when checking post content length', () => {
    const valid = postSchema.safeParse({
      title: 'Clean Architecture',
      slug: 'clean-architecture-101',
      content: '<p>Enough readable text here.</p>',
      status: 'active',
    });
    expect(valid.success).toBe(true);

    const tooLongSlug = postSchema.safeParse({
      title: 'Clean Architecture',
      slug: 'a'.repeat(37),
      content: '<p>Enough readable text here.</p>',
      status: 'active',
    });
    expect(tooLongSlug.success).toBe(false);

    const emptyHtmlContent = postSchema.safeParse({
      title: 'Clean Architecture',
      slug: 'clean-slug',
      content: '<p>   <br/>  </p>',
      status: 'active',
    });
    expect(emptyHtmlContent.success).toBe(false);
  });

  it('validates support inquiry minimum message length', () => {
    expect(
      supportSchema.safeParse({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Help',
        message: 'Too short',
      }).success
    ).toBe(false);

    expect(
      supportSchema.safeParse({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Sync issue',
        message: 'Could not sync my draft while offline.',
      }).success
    ).toBe(true);
  });
});
