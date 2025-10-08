/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Challenge_Type } from './Challenge_Type';
import type { Environment } from './Environment';
import type { ObjectiveRef } from './ObjectiveRef';
export type Challenge = {
    _id?: string;
    name?: string;
    description?: string;
    type?: Challenge_Type;
    environment?: Environment;
    points?: number;
    relatedObjectives?: Array<ObjectiveRef>;
};

