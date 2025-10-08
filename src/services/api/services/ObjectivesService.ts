/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import { request as __request } from '../core/request';
import { OpenAPI } from '../core/OpenAPI';
import { Locale } from '@/i18n/i18n-config';
import type { Objective } from '../models/Objective';


export class ObjectivesService {

    /**
     * Get all objectives
     * @returns Objective Success
     * @throws ApiError
     */
    public static async getObjectives(lang: Locale): Promise<Objective[]> {
        return await __request(OpenAPI, {
            method: 'GET',
            url: `/{lang}/objectives`,
            path: {
                'lang': lang,
            },
        });
    }

}
