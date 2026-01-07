import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDTO } from './dto/create-user-dto';

@Controller()
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @MessagePattern("create-user")
  async createUser(@Payload() data: RegisterDTO){{
    return await this.userService.register(data);
  }}

  @MessagePattern("get-users")
  async getUser(@Payload() userId: string) {
    return await this.userService.getUsers()
  }

  @MessagePattern("get-user-by-id")
  async getUserById(userId: string) {
    return await this.userService.getUserById(userId)
  }
  
  @MessagePattern("find-by-username")
  async findByUsername(@Payload() username: string) {
    return await this.userService.findByUsername(username);
  }
  
}