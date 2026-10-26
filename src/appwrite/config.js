import conf from "../conf/conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";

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
            console.log("Appwrite Service :: createPost :: err", err);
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
            console.log("Appwrite service :: updatePost :: err", err);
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
            console.log("Appwrite service :: deletePost :: err", err);
            return false;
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
            console.log("Appwrite Service :: getPost :: err", err);
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments({
                databaseId: conf.appwriteDatabaseId,
                collectionId: conf.appwriteCollectionId,
                queries,
            });
        } catch (err) {
            console.log("Appwrite service :: getPosts :: err", err);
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
            console.log("Appwrite service :: uploadFile :: err", err);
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
            console.log("Appwrite service :: deleteFile :: err", err);
            return false;
        }
    }

    filePreview(fileId) {
        // ✅ FIXED: .href converts the URL object to a plain string
        // Use this string directly in <img src={...} />
        return this.bucket.getFilePreview({
            bucketId: conf.appwriteBucketId,
            fileId,
        }).href;
    }
}

const service = new Service();
export default service;