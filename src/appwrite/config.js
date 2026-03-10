import conf from '../conf.js';
import {Client ,ID ,Databases,Storage,Query} from 'appwrite';

export class Service{
    client = new Client();
    databases;
    bucket;
    query;

    constructor(){
        this.client 
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
        this.query=new Query();
    }
}

const service = new Service();

export default service;