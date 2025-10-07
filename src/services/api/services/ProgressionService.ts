/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Badge } from '../models/Badge';
import type { GlobalProgress } from '../models/GlobalProgress';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProgressionService {
    /**
     * Récupérer le score global de l'utilisateur
     * @param lang
     * @returns GlobalProgress Données de progression de l'utilisateur.
     * @throws ApiError
     */
    public static getProgressGlobal(
        lang: 'en' | 'fr',
    ): CancelablePromise<GlobalProgress> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/{lang}/progress/global',
            path: {
                'lang': lang,
            },
            errors: {
                401: `Non autorisé.`,
            },
        });
    }
    /**
     * Récupérer la liste des badges de l'utilisateur
     * @param lang
     * @returns any Liste des badges gagnés par l'utilisateur.
     * @throws ApiError
     */
    public static getProgressBadges(
        lang: 'en' | 'fr',
    ): CancelablePromise<{
        badges?: Array<Badge>;
    }> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/{lang}/progress/badges',
            path: {
                'lang': lang,
            },
            errors: {
                401: `Non autorisé.`,
            },
        });
    }
}
