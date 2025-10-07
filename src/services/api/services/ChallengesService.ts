/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Challenge } from '../models/Challenge';
import type { ChallengeComplete } from '../models/ChallengeComplete';
import type { ChallengeCompleteResponse } from '../models/ChallengeCompleteResponse';
import type { Environment } from '../models/Environment';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ChallengesService {
    /**
     * Récupérer la liste de tous les défis
     * @param lang
     * @param environment Filtre les défis par environnement (ville ou campagne).
     * @returns Challenge Liste de défis.
     * @throws ApiError
     */
    public static getChallenges(
        lang: 'en' | 'fr',
        environment?: Environment,
    ): CancelablePromise<Array<Challenge>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/{lang}/challenges',
            path: {
                'lang': lang,
            },
            query: {
                'environment': environment,
            },
        });
    }
    /**
     * Récupérer le défi du jour de l'utilisateur
     * @param lang
     * @returns Challenge Le défi du jour de l'utilisateur.
     * @throws ApiError
     */
    public static getChallengesDaily(
        lang: 'en' | 'fr',
    ): CancelablePromise<Challenge> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/{lang}/challenges/daily',
            path: {
                'lang': lang,
            },
            errors: {
                401: `Non autorisé.`,
            },
        });
    }
    /**
     * Valider un défi comme accompli
     * @param lang
     * @param requestBody
     * @returns ChallengeCompleteResponse Défi validé avec succès.
     * @throws ApiError
     */
    public static postChallengesComplete(
        lang: 'en' | 'fr',
        requestBody: ChallengeComplete,
    ): CancelablePromise<ChallengeCompleteResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/{lang}/challenges/complete',
            path: {
                'lang': lang,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Défi invalide ou déjà complété.`,
            },
        });
    }
    /**
     * Récupérer un défi par son ID
     * @param lang
     * @param id
     * @returns Challenge Un défi.
     * @throws ApiError
     */
    public static getChallenges1(
        lang: 'en' | 'fr',
        id: string,
    ): CancelablePromise<Challenge> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/{lang}/challenges/{id}',
            path: {
                'lang': lang,
                'id': id,
            },
            errors: {
                404: `Défi non trouvé.`,
            },
        });
    }
}
