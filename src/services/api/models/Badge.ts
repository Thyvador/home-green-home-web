/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Challenge_Type } from './Challenge_Type';
import type { Objective } from './Objective';
export type Badge = {
    _id?: string;
    name?: string;
    type?: Challenge_Type;
    relatedObjectives?: Array<Objective>;
    relatedChallenge?: {
        _id?: string;
        name?: string;
    };
    description?: string;
    iconUrl?: string;
};

