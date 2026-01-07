import { Injectable } from '@nestjs/common';
import { RegisterDTO } from './dto/create-user-dto';
import { PrismaService } from './prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class UsersService {

  constructor(private prisma: PrismaService) {}
  
  async register(data: RegisterDTO)  {
    const existingEmail = await this.prisma.user.findFirst({
      where: {
        email: data.email,
      }
    });

    if (existingEmail) {
      throw new RpcException({
        statusCode: 409,
        message: 'Email already exists'
      });
    }

    const existingUsername= await this.prisma.user.findFirst({
      where: {
        username: data.username.toLowerCase()
      }
    });

    if (existingUsername) {
      throw new RpcException({
        statusCode: 409,
        message: 'Username already exists'
      });
    }
    
    return await this.prisma.user.create({
      data:{
        email: data.email,
        username: data.username,
        password: data.password,
        name: data.name,
        role: "user"
      },
      select: {
        id: true,
        email: true,
        username: true,
        name: true,
        role: true,
        createdAt: true,
      }
    });
  }

  async getUsers() {
    return await this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
      }
    })
  }

  async getUserById(userId: string) {
    return await this.prisma.user.findUnique({
      where: {id: userId}
    })
  }

  async findByUsername(username: string){
    return await this.prisma.user.findUnique({
      where: {username},
      select: {
        id: true,
        username: true,
        email: true,
        password: true,
        role: true,
      }
    })
  }

}