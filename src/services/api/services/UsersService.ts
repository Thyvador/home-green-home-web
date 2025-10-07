/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { LoginRequest } from '../models/LoginRequest';
import type { LoginResponse } from '../models/LoginResponse';
import type { User } from '../models/User';
import type { UserRegisterRequest } from '../models/UserRegisterRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UsersService {
    /**
     * Créer un nouveau compte utilisateur
     * @param requestBody
     * @returns any Compte créé avec succès.
     * @throws ApiError
     */
    public static postUsersRegister(
        requestBody: UserRegisterRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/users/register',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Erreur dans les données fournies.`,
            },
        });
    }
    /**
     * Connecter un utilisateur
     * @param requestBody
     * @returns LoginResponse Connexion réussie.
     * @throws ApiError
     */
    public static postUsersLogin(
        requestBody: LoginRequest,
    ): CancelablePromise<LoginResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/users/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Mauvais email ou mot de passe.`,
            },
        });
    }
    /**
     * Récupérer le profil de l'utilisateur connecté
     * @returns User Profil de l'utilisateur.
     * @throws ApiError
     */
    public static getUsersMe(): CancelablePromise<User> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/users/me',
            errors: {
                401: `Non autorisé.`,
            },
        });
    }
    /**
     * Mettre à jour les informations du profil de l'utilisateur
     * @param requestBody
     * @returns any Profil mis à jour.
     * @throws ApiError
     */
    public static putUsersMe(
        requestBody: User,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/users/me',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Non autorisé.`,
            },
        });
    }
}
