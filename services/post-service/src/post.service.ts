import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';
import { PostDTO } from './dto/PostDto';

@Injectable()
export class PostService {

  constructor(private prisma: PrismaService){}

  async createPost(data: PostDTO) {

    console.log("Data di post service: ", data)

    return await this.prisma.post.create({
      data:{
        title: data.title,
        content: data.content,
        userId: data.userId
      },
      select: {
        id: true,
        title: true,
        content: true,
        userId: true,
      }
    });
  }

  async updatePost(data: PostDTO & { id: string }) {

    // console.log("Data di product service: ", data)

    return await this.prisma.post.update({
      where: {
        id: data.id
      },
      data:{
        title: data.title,
        content: data.content
      },
      select: {
        id: true,
        title: true,
        content: true,
        userId: true
      }
    });
  }

  async getAllPosts () {
    return await this.prisma.post.findMany({
      select: {
        id: true,
        title: true,
        content: true,
        userId: true,
      }
    })
  }

  async getPostById (id: string){
    try{
      return await this.prisma.post.findUnique({
        where: {id}
      })
    }
    catch(e){
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

  async getUserPosts(userId: string) {

    try{
      const posts = await this.prisma.post.findMany({
        where: {userId},
        select: {
          id: true,
          title: true,
          content: true,
          userId: true
        }
      })

      return posts;
    }
    catch(e){
      throw new RpcException({
        statusCode: 500,
        message: e
      })
    }
  }

  async deletePost(postId: string, userId: string) {
    try {
      
      const post = await this.prisma.post.findUnique({
        where: { id: postId }
      });

      if (!post) {
        throw new RpcException({
          statusCode: 404,
          message: "Post not found"
        });
      }

      if (post.userId !== userId) {
        throw new RpcException({
          statusCode: 403,
          message: "You don't have permission to delete this post"
        });
      }

      await this.prisma.post.delete({
        where: {
          id: postId
        }
      });

      return {
        statusCode: 200,
        message: "Post successfully deleted"
      };
    } catch (e) {
      if (e instanceof RpcException) {
        throw e;
      }
      throw new RpcException({
        statusCode: 500,
        message: e
      });
    }
  }

}