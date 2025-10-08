/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Challenge_Type } from './Challenge_Type';
import type { ObjectiveRef } from './ObjectiveRef';
export type Badge = {
    _id?: string;
    name?: string;
    type?: Challenge_Type;
    relatedObjectives?: Array<ObjectiveRef>;
    relatedChallenge?: {
        _id?: string;
        name?: string;
    };
    description?: string;
    iconUrl?: string;
};

