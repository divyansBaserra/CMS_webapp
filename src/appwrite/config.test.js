import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Service } from './config';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

describe('Appwrite Service offline localStorage fallback', () => {
  let service;

  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
    service = new Service();

    const offlineErr = new Error('Network offline');
    service.databases = {
      listDocuments: vi.fn().mockRejectedValue(offlineErr),
      createDocument: vi.fn().mockRejectedValue(offlineErr),
      updateDocument: vi.fn().mockRejectedValue(offlineErr),
      deleteDocument: vi.fn().mockRejectedValue(offlineErr),
      getDocument: vi.fn().mockRejectedValue(offlineErr),
    };
  });

  it('serves seed posts when cloud listDocuments fails', async () => {
    const result = await service.getPosts();
    expect(result.total).toBeGreaterThan(0);
    expect(result.documents.length).toBe(result.total);
  });

  it('creates, reads, updates, and deletes posts in localStorage fallback', async () => {
    await service.createPost({
      title: 'Offline Draft',
      slug: 'offline-draft',
      content: '<p>Saved while backend is paused.</p>',
      status: 'active',
      userId: 'user-1',
    });

    const fetched = await service.getPost('offline-draft');
    expect(fetched.title).toBe('Offline Draft');

    const updated = await service.updatePost('offline-draft', {
      title: 'Updated Draft',
      content: '<p>Updated content.</p>',
      status: 'inactive',
    });
    expect(updated.title).toBe('Updated Draft');
    expect(updated.status).toBe('inactive');

    const deleted = await service.deletePost('offline-draft');
    expect(deleted).toBe(true);
    expect(await service.getPost('offline-draft')).toBe(false);
  });

  it('returns direct URLs and empty string cleanly in getFilePreview', () => {
    expect(service.getFilePreview('')).toBe('');
    expect(service.getFilePreview('https://example.com/cover.png')).toBe(
      'https://example.com/cover.png'
    );
    expect(service.getFilePreview('blob:http://localhost/123')).toBe(
      'blob:http://localhost/123'
    );
  });
});
