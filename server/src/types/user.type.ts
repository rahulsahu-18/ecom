
export interface IUser {
    name:string,
    email:string,
    password:string,
    cart:[any]
}

export interface IUserBodyType {
    name?:string,
    password:string,
    email:string
}