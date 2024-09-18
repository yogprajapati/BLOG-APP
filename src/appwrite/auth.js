import conf from '../conf/conf.js'
import { Client, Account, ID } from "appwrite";

export class AuthService {

    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteprojectid)
        this.account = new Account(this.client)
    }

    async createAccount({ email, name, password }) {
        try {
            const userAccount = this.account.create(ID.unique(), email, name, password)

            if (userAccount) {
                return this.login({email,password})
            }
            else {
                return userAccount
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession(
                email,password
            )
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Error in GET CURRENT USER :: ",error);
        }
        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions()
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();

export default authService;