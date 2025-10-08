
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export interface CreateUserInput {
    firstName: string;
    lastName?: Nullable<string>;
}

export interface UpdateUserInput {
    firstName?: Nullable<string>;
    id: number;
    lastName?: Nullable<string>;
}

export interface IMutation {
    createUser(createUserInput: CreateUserInput): User | Promise<User>;
    removeUser(id: number): boolean | Promise<boolean>;
    updateUser(updateUserInput: UpdateUserInput): User | Promise<User>;
}

export interface IQuery {
    findManyUser(): User[] | Promise<User[]>;
    findOneUser(id: number): Nullable<User> | Promise<Nullable<User>>;
}

export interface User {
    firstName: string;
    id: number;
    lastName: string;
}

type Nullable<T> = T | null;
