import conf from "../conf/conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";
import authService from "./auth.js";

const INITIAL_SEED_POSTS = [
    {
        $id: "art-of-fast-software",
        title: "The Art of Fast Software: Why Milliseconds Matter",
        content: "<p>Great software feels weightless. When you press a key or tap a link, the screen should respond immediately—without flickering, hesitation, or full-page reloads. In modern writing tools, maintaining smooth transitions between drafting and previewing isn’t just a technical detail; it’s what keeps you in flow.</p><p>By loading assets ahead of time and avoiding redundant server roundtrips, our architecture delivers desktop-class responsiveness directly in your browser.</p>",
        featuredImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        userId: "editorial-team",
        $createdAt: new Date().toISOString(),
    },
    {
        $id: "designing-for-quiet-confidence",
        title: "Designing for Quiet Confidence: Lessons in Software Craft",
        content: "<p>Most modern productivity apps try too hard. They clutter your screen with neon alerts, endless dials, and corporate jargon. But true craftsmanship is about what you leave out.</p><p>By respecting spacious margins, clean typography, and calm contrast, tools become invisible—leaving only you and your creative work.</p>",
        featuredImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        userId: "editorial-team",
        $createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        $id: "cloud-storage-made-simple",
        title: "Cloud Storage That Never Gets in Your Way",
        content: "<p>The best cloud backup is the one you never have to think about. When inspiration strikes, you shouldn't have to worry about whether your draft was saved or your image uploaded properly.</p><p>Here is how modern architecture pairs resilient local caching with cloud storage to ensure your writing is always safe, backed up, and ready anywhere.</p>",
        featuredImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        status: "active",
        userId: "editorial-team",
        $createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
];

function getStoredLocalPosts() {
    try {
        const stored = localStorage.getItem("editorial_local_posts") || localStorage.getItem("lumina_local_posts");
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
        localStorage.setItem("editorial_local_posts", JSON.stringify(INITIAL_SEED_POSTS));
        return INITIAL_SEED_POSTS;
    } catch {
        return INITIAL_SEED_POSTS;
    }
}

function saveStoredLocalPosts(posts) {
    try {
        localStorage.setItem("editorial_local_posts", JSON.stringify(posts));
    } catch (e) {
        console.warn("Could not save posts to localStorage", e);
    }
}

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, content, slug, featuredImage, status, userId }) {
        try {
            return await this.databases.createDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                documentId: slug,
                data: { title, content, featuredImage, status, userId },
            });
        } catch (err) {
            console.warn("Appwrite Service :: createPost fallback to local repository ::", err);
            if (authService.isUnauthorizedError(err)) {
                authService.triggerSessionExpired('Your session has expired. Please sign in again to publish.');
            }
            // Local resilient fallback
            const newDoc = {
                $id: slug,
                title,
                content,
                featuredImage: featuredImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
                status: status || "active",
                userId: userId || "local-author",
                $createdAt: new Date().toISOString(),
            };
            const current = getStoredLocalPosts();
            const updated = [newDoc, ...current.filter((p) => p.$id !== slug)];
            saveStoredLocalPosts(updated);
            return newDoc;
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.databases.updateDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                documentId: slug,
                data: { title, content, featuredImage, status },
            });
        } catch (err) {
            console.warn("Appwrite service :: updatePost fallback to local repository ::", err);
            if (authService.isUnauthorizedError(err)) {
                authService.triggerSessionExpired('Your session has expired. Please sign in again to update posts.');
            }
            const current = getStoredLocalPosts();
            const index = current.findIndex((p) => p.$id === slug);
            if (index !== -1) {
                const updatedDoc = {
                    ...current[index],
                    title,
                    content,
                    featuredImage: featuredImage || current[index].featuredImage,
                    status,
                    $updatedAt: new Date().toISOString(),
                };
                current[index] = updatedDoc;
                saveStoredLocalPosts(current);
                return updatedDoc;
            }
            return false;
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                documentId: slug,
            });
            return true;
        } catch (err) {
            console.warn("Appwrite service :: deletePost fallback to local repository ::", err);
            if (authService.isUnauthorizedError(err)) {
                authService.triggerSessionExpired('Your session has expired. Please sign in again to delete posts.');
            }
            const current = getStoredLocalPosts();
            const filtered = current.filter((p) => p.$id !== slug);
            saveStoredLocalPosts(filtered);
            return true;
        }
    }

    async getPost(slug) {
        try {
            return await this.databases.getDocument({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                documentId: slug,
            });
        } catch (err) {
            console.warn("Appwrite Service :: getPost fallback to local repository ::", err);
            const current = getStoredLocalPosts();
            const match = current.find((p) => p.$id === slug);
            return match || false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            const res = await this.databases.listDocuments({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                queries,
            });
            if (res && res.documents) return res;
            throw new Error("Empty documents payload from cloud");
        } catch (err) {
            console.warn("Appwrite service :: getPosts fallback to local repository ::", err);
            const localDocs = getStoredLocalPosts();
            return {
                total: localDocs.length,
                documents: localDocs,
            };
        }
    }

    async uploadFile(file) {
        try {
            return await this.bucket.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file,
            });
        } catch (err) {
            console.warn("Appwrite service :: uploadFile fallback to local URL ::", err);
            if (authService.isUnauthorizedError(err)) {
                authService.triggerSessionExpired('Your session has expired. Please sign in again to upload media.');
            }
            try {
                const objectUrl = URL.createObjectURL(file);
                return { $id: objectUrl };
            } catch {
                return { $id: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80" };
            }
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId,
            });
            return true;
        } catch (err) {
            console.warn("Appwrite service :: deleteFile error", err);
            return true;
        }
    }

    getFilePreview(fileId) {
        if (!fileId) return "";
        if (typeof fileId === "string" && (fileId.startsWith("http") || fileId.startsWith("blob:") || fileId.startsWith("data:"))) {
            return fileId;
        }
        try {
            const preview = this.bucket.getFilePreview({
                bucketId: conf.appwriteBucketId,
                fileId,
            });
            return preview?.href || preview;
        } catch (err) {
            console.warn("Appwrite service :: getFilePreview error", err);
            return "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";
        }
    }

    filePreview(fileId) {
        return this.getFilePreview(fileId);
    }
}

const service = new Service();
export default service;
