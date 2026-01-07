import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";
import { RolesGuard } from "src/guards/roles/roles.guard";
import { CurrentUser } from "src/decorators/current-user.decorator";
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { CreatePostDto, UpdatePostDto, PostResponseDto } from 'src/dto/post.dto';

@ApiTags('Posts')
@Controller("api/posts")
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class PostController{

    constructor(@Inject("POST-SERVICE") private readonly postClient:ClientProxy) {}

    @Post("post")
    @ApiOperation({ summary: 'Create a new post (requires authentication)' })
    @ApiBody({ type: CreatePostDto })
    @ApiResponse({ status: 201, description: 'Post created successfully', type: PostResponseDto })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async createPost(
        @CurrentUser('userId') userId: string,
        @Body() body: CreatePostDto
    ) {
        
        const postDto = {
            title: body.title,
            content: body.content,
            userId: userId
        };

        try {
            return await firstValueFrom(this.postClient.send("create-post", postDto));
        } 
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }

    @Patch("post/:id")
    @ApiOperation({ summary: 'Update a post (requires authentication)' })
    @ApiParam({ name: 'id', description: 'Post ID' })
    @ApiBody({ type: UpdatePostDto })
    @ApiResponse({ status: 200, description: 'Post updated successfully', type: PostResponseDto })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    async updatePost(
        @CurrentUser('userId') userId: string,
        @Param("id") id: string,
        @Body() body: UpdatePostDto
    ) {
        const postDto = {
            id,
            title: body.title,
            content: body.content,
            userId: userId
        };

        try {
            return await firstValueFrom(this.postClient.send("update-post", postDto));
        } 
        catch (err) {
            console.error("Error sending to microservice:", err);
            throw err;
        }
    }

    @Get("post")
    @ApiOperation({ summary: 'Get all posts (requires authentication)' })
    @ApiResponse({ status: 200, description: 'List of posts', type: [PostResponseDto] })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getPosts() {
        try{
            return await firstValueFrom(this.postClient.send("get-posts",{}))
        }
        catch(e){
            console.log("Err Get Products: ", e);
            throw e;
        }
    }

    @Get("post/:id")
    @ApiOperation({ summary: 'Get post by ID (requires authentication)' })
    @ApiParam({ name: 'id', description: 'Post ID' })
    @ApiResponse({ status: 200, description: 'Post found', type: PostResponseDto })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    async getProductDetail(@Param("id") id: string) {
        try{
            return await firstValueFrom(this.postClient.send("get-post-by-id", id))
        }
        catch(e){
            console.log("Err Get Products: ", e);
            throw e;
        }
    }

    @Get("my-posts")
    @ApiOperation({ summary: 'Get current user\'s posts (requires authentication)' })
    @ApiResponse({ status: 200, description: 'List of user\'s posts', type: [PostResponseDto] })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getMyPosts(@CurrentUser('userId') userId: string) {

        try{
            return await firstValueFrom(this.postClient.send("get-post-by-user",userId))
        }   
        catch(e){
            console.log("Err Get My Posts: ", e)
            throw e;
        }
    }

    @Delete("post/:id")
    @ApiOperation({ summary: 'Delete a post (requires authentication and ownership)' })
    @ApiParam({ name: 'id', description: 'Post ID' })
    @ApiResponse({ status: 200, description: 'Post deleted successfully' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    @ApiResponse({ status: 403, description: 'Forbidden - not post owner' })
    @ApiResponse({ status: 404, description: 'Post not found' })
    async deletePost(
        @CurrentUser('userId') userId: string,
        @Param("id") postId: string
    ) {
        try {
            return await firstValueFrom(this.postClient.send("delete-post", { postId, userId }));
        } 
        catch (e) {
            console.error("Error deleting post:", e);
            throw e;
        }
    }
}