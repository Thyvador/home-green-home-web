/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Environment } from './Environment';
import type { Password } from './Password';
import type { UserBase } from './UserBase';
export type User = (UserBase & {
    password?: Password;
    newPassword?: Password;
    environment?: Environment;
    objectives?: Array<string>;
});

