import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PostService } from './post.service';
import type { PostDTO } from './dto/PostDto';

@Controller()
export class PostController {
  constructor(private readonly postService: PostService) {}

  @MessagePattern("create-post")
  async createPost(postDto: PostDTO) {

    // console.log("Post DTO di Post Controller: ", postDto)

    return this.postService.createPost(postDto);
  }

  @MessagePattern("update-post")
  async updatePost(postDto: PostDTO & { id: string }) {
    return this.postService.updatePost(postDto);
  }

  @MessagePattern("get-posts")
  getAllPosts () {
    return this.postService.getAllPosts();
  }

  @MessagePattern("get-post-by-id")
  getPostById (id: string) {
    return this.postService.getPostById(id);
  }

  @MessagePattern("get-post-by-user")
  getUserPosts(userId: string){
    return this.postService.getUserPosts(userId);
  }

  @MessagePattern("delete-post")
  deletePost(data: { postId: string; userId: string }){
    return this.postService.deletePost(data.postId, data.userId);
  }

}