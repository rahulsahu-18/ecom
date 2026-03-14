interface IUser {
    name:string,
    email:string,
    _id:string,
    cart:[]
}

interface IGetUser {
    user:IUser,
    success:boolean,
    message:string
}