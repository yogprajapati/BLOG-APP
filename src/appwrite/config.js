import conf from '../conf/conf'
import { Client, ID, Databases, Storage,Query } from "appwrite";

export class DatabaseService{

    client = new Client()
    databases;
    bucket;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteprojectid)
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }

    async CreatePost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug,{
                title,
                content,
                featuredImage,
                status,
                userId
            })
        } catch (error) {
            throw error;
        }
    }

    async UpdatePost(slug, {title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug,{
                title,
                content,
                featuredImage,
                status,
            })
        } catch (error) {
            throw error;
        }
    }

    async DeletePost(slug){
        try {
             await this.databases.deleteDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug)
             return true
        } catch (error) {
            throw error;
            return false
        }
    }

    async getPost(slug) {
        try {
            await this.databases.getDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug)
            return true
       } catch (error) {
           throw error;
           return false
       }
    }

    async getPosts(quries = [Query.equal("status","active")]){
        try {
            await this.databases.listDocuments(conf.appwritedatabaseid,conf.appwritecollectionid,quries,)
            return true
       } catch (error) {
           throw error;
           return false
       }
    }

    async FileUpload(file){
        try {
           return await this.bucket.createFile(conf.appwritebucketid,ID.unique,file)
        } catch (error) {
            throw error;
            return false
        }
    }

    async DeleteFile(FileId){
        try {
            return await this.bucket.deleteFile(conf.appwritebucketid,FileId)
        } catch (error) {
            throw error;
        }
    }

    getFilePreview(FileId){
        return this.bucket.getFilePreview(conf.appwritebucketid,FileId)
    }
}

const databaseService = new DatabaseService()

export default databaseService