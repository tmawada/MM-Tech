import { Body, Controller, Get, Inject, Patch, Query, Req, UseGuards } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { AuthGuard } from "src/guards/auth/auth.guard";
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { UserResponseDto } from 'src/dto/user.dto';

@ApiTags('Users')
@Controller("api/users")
export class UsersController{

    constructor(@Inject("USER-SERVICE") private readonly usersClient:ClientProxy) {}

    @Get("user/id")
    @ApiOperation({ summary: 'Get user by ID' })
    @ApiQuery({ name: 'userId', description: 'User ID', example: '550e8400-e29b-41d4-a716-446655440000' })
    @ApiResponse({ status: 200, description: 'User found', type: UserResponseDto })
    @ApiResponse({ status: 404, description: 'User not found' })
    async getUserById(@Query("userId") userId: string){
        try {
            return await firstValueFrom(this.usersClient.send("get-user-by-id", userId));
        } catch (e) {
            console.error("API Gateway error:", e);
            throw e;
        }
    }

    @UseGuards(AuthGuard)
    @ApiBearerAuth('JWT-auth')
    @Get("get-users")
    @ApiOperation({ summary: 'Get all users (requires authentication)' })
    @ApiResponse({ status: 200, description: 'List of users', type: [UserResponseDto] })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getUser(){
        const user$ = this.usersClient.send("get-users", {});
        
        return await firstValueFrom(user$);
    }
    
}