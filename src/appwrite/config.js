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
            const post =  await this.databases.createDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug,{
                title,
                content,
                featuredImage,
                status,
                userId,
            })

            console.log("Create post",post);
            
            return post
        } catch (error) {
            // throw error;
            console.log("Error in create post",error);    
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
          return await this.databases.getDocument(conf.appwritedatabaseid,conf.appwritecollectionid,slug)
          
       } catch (error) {
           throw error;
           return false
       }
    }

    async getPosts(quries = [Query.equal("status","active")]){
        try {
           return await this.databases.listDocuments(conf.appwritedatabaseid,conf.appwritecollectionid,quries)
       } catch (error) {
           throw error;
           return false
       }
    }

    async FileUpload(file){
        console.log("UNDER FILE UPLOAD",file);
        try {
           return await this.bucket.createFile(conf.appwritebucketid,ID.unique(),file)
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
        console.log("FileID Under FUNC",FileId);
        
        return this.bucket.getFilePreview(conf.appwritebucketid,FileId
            
        )
    }
}

const databaseService = new DatabaseService()

export default databaseService