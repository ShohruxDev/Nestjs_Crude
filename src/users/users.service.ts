import { Injectable, NotFoundException } from "@nestjs/common"
import { log } from "console"

@Injectable()
export class UserService{
    private users =  [
        {
            id:1,
            name:"Ali",
            age:21
        },
        {
            id:2,
            name:"Vali",
            age:21
        },
        {
            id:3,
            name:"Alisher",
            age:20
        },
    ]
    getAllUsers(){
        return this.users
    }
    searchUser(search:{name:string, age:number}){
        const {name, age} = search
     const user = this.users.find(user => user.name == name && user.age == age)     
      if (!user) {
        throw new NotFoundException()
      }
     return {
        success : true,
        data: user
     }
    }

    createUser(payload : {name : string, age : number}){
      const newUser = {
        id : this.users.length ? this.users[this.users.length - 1].id +1 : 1,
        name:payload.name,
        age:payload.age
      }

      this.users.push(newUser)
      return {
        success : true,
        message: "User created"
      }
    }

    deleteUser(id : number){
        this.users = this.users.filter(user => user.id != id)
        let existUser = this.users.find(user => user.id == id)
        if (!existUser) {
            throw new NotFoundException("User not found with this id")
        }
        return {
            success : true,
            message: "User deleted"
        }
    }
}