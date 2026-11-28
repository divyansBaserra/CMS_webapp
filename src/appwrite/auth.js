import conf from '../conf/conf.js';
import { Client, Account, ID } from 'appwrite';

/**
 * Standardized Authentication & Session Event Identifiers
 */
export const AUTH_EVENTS = {
    SESSION_EXPIRED: 'auth:session-expired',
    SESSION_REVOKED: 'auth:session-revoked',
};

export class AuthService {
    client = new Client();
    account;
    _lastKnownUser = null;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    /**
     * Determines whether an error is caused by session expiration / unauthorized status.
     */
    isUnauthorizedError(error) {
        if (!error) return false;
        const code = error?.code || error?.status;
        const type = error?.type || '';
        const msg = String(error?.message || '').toLowerCase();

        return (
            code === 401 ||
            code === 403 ||
            type === 'user_unauthorized' ||
            type === 'general_unauthorized_scope' ||
            type === 'user_invalid_token' ||
            msg.includes('missing scope') ||
            msg.includes('unauthorized') ||
            msg.includes('user not found')
        );
    }

    /**
     * Dispatches a global session expired notification across the application.
     */
    triggerSessionExpired(reason = 'Your session has expired or is no longer valid.') {
        if (typeof window !== 'undefined') {
            window.dispatchEvent(
                new CustomEvent(AUTH_EVENTS.SESSION_EXPIRED, {
                    detail: { reason, timestamp: Date.now() },
                })
            );
        }
        this._lastKnownUser = null;
    }

    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );
            if (userAccount) {
                return await this.login({ email, password });
            }
            return userAccount;
        } catch (error) {
            console.error('Appwrite service :: createAccount :: error', error);
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            const session = await this.account.createEmailPasswordSession({ email, password });
            if (session) {
                this._lastKnownUser = await this.getCurrentUser();
            }
            return session;
        } catch (err) {
            console.error('Appwrite service :: login :: error', err);
            throw err;
        }
    }

    async getCurrentUser() {
        try {
            const user = await this.account.get();
            this._lastKnownUser = user;
            return user;
        } catch (err) {
            // If we previously had an active user session and now get 401, session has expired
            if (this.isUnauthorizedError(err) && this._lastKnownUser) {
                this.triggerSessionExpired('Session expired. Please sign in again.');
            }
            this._lastKnownUser = null;
            return null;
        }
    }

    /**
     * Actively validates whether the current user session is still alive on Appwrite Cloud.
     * Used on tab visibility / focus change or before sensitive mutations.
     */
    async validateActiveSession() {
        try {
            const user = await this.account.get();
            this._lastKnownUser = user;
            return user;
        } catch (err) {
            if (this.isUnauthorizedError(err)) {
                this.triggerSessionExpired('Your session has expired due to inactivity.');
            }
            this._lastKnownUser = null;
            return null;
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (err) {
            console.warn('Appwrite service :: logout error or sessions already deleted', err);
        } finally {
            this._lastKnownUser = null;
        }
    }
}

const authService = new AuthService();
export default authService;
