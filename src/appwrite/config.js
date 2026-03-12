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
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        },
      );
    } catch (err) {
      console.log("Appwrite Service :: createDatabase :: err ", err);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        },
      );
    } catch (err) {
      console.log("Appwrite service :: updatePost :: err ", err);
    }
  }

  async deletePost(slug) {
    try {
       await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
      );
    } catch (err) {
      console.log("Appwrite service :: deletePost :: err", err);
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
      );
    } catch (err) {
      console.log("Appwrit Service :: getPost :: err", err);
    }
  }

  async getPosts(query = [Query.equal("status", true)]) {
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        query,
        // query.limit(100), 100 -> pagination
        // query.offset(0),  0 -> result offsetlt
      );
    } catch (err) {
      console.log("Appwrite sevice :: getPosts :: err", err);
    }
  }

  // File upload service

  async uploadFile(file) {
    // this fnc returns a file id
    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file,
      );
    } catch (err) {
      console.log("Appwrite service :: uploadFile :: err", err);
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(
        conf.appwriteBucketId,
        fileId,
      );
      return true;
    } catch (err) {
      console.log("Appwrite service :: deleteFile :: err", err);
      return false;
    }
  }

  filePreview(fileId) {
    // getFilePreview returns a URL, not a Promise — no async/await needed
    return this.bucket.getFilePreview(
      conf.appwriteBucketId,
      fileId,
    );
  }


}

const service = new Service();

export default service;
