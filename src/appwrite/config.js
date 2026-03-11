import conf from "../conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;
  query;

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
        conf.appwrite.DatabaseId,
        conf.appwrite.CollectionId,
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
        conf.appwrite.Collection.Id,
        slug,
      );
    } catch (err) {
      console.log("Appwrit Service :: getPost :: err", err);
    }
  }

  async getPosts(query = [Query.equal("status", true)]) {
    try {
      return await this.listDocuments(
        conf.appwrite.DatabaseId,
        conf.appwrite.CollectionId,
        query,
        query.limit(100), //100 -> pagination
        query.offset(0), //0 -> result offsetlt
      );
    } catch (err) {
      console.log("Appwrite sevice :: getPosts :: err", err);
    }
  }

// File upload service

async uploadFile(file){
    // this fnc return a file id 
    try{
        return await this.bucket.createFile(
            conf.appwrite.BucketId
            ID.unique(),
            file,
        )
    }catch(err){
        console.log("Appwrite uploadFile :: err" ,err);
    }
}
async deleteFile(fileId){
    try{
         await this.bucket.deleteFile(
            conf.appwrite.BucketId,
             fileId
        )
        return true;

    }catch(err){
        console.log("Appwrite service :: deleteFile :: err" ,err);
        return false;
    }
}

async filePreview(fileId){
    try{
        return await this.bucket.getFilePreview(
            conf.appwrite.BucketId,
            fileId
        )
    }catch(err){
        console.log("Appwrite service :: filePreview :: err ", err);
        return false;
    }

}

}

const service = new Service();

export default service;
