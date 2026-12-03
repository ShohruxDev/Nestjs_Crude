import { Body, Controller, Delete, Get, Param, Post, Query } from "@nestjs/common";
import { UserService } from "./users.service.js";
interface createUserDto{
    name: string,
    age: number
}
@Controller()
export class UserController{
    constructor(private readonly userService : UserService){}
    @Get("users/all")
    getUsers(){
        return this.userService.getAllUsers()
    }
    
    @Get("users")
    getUserSearch(@Query() search : {name:string, age:number}){
      return this.userService.searchUser(search)
    }
    @Post("users")
    creteUser(@Body() payload : createUserDto){
        return this.userService.createUser(payload)
    }

    @Delete("users/:userId")
    deleteUser(@Param("userId") id : number){
    return this.userService.deleteUser(id)
    }
}