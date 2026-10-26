import conf from '../conf/conf.js';
import { Client, Account, ID } from 'appwrite';

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            // ✅ FIXED: account.create() takes positional args, NOT an object
            // Old (broken): this.account.create({ userId, email, password, name })
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );
            if (userAccount) {
                return await this.login({ email, password });
            } else {
                return userAccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            // ✅ Already correct for v23
            return await this.account.createEmailPasswordSession({ email, password });
        } catch (err) {
            throw err;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (err) {
            console.log('Appwrite service :: getCurrentUser :: error', err);
        }
        return null;
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (err) {
            console.log('Appwrite service :: logout :: error', err);
        }
    }
}

const authService = new AuthService();
export default authService;