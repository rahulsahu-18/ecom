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

interface HeroData {
  text1: string
  text2: string
}

interface HeroProps {
  heroData: HeroData
  heroCount: number
  setHeroCount: React.Dispatch<React.SetStateAction<number>>
}
