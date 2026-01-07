import { Body, Controller, Get, HttpException, HttpStatus, Inject, Post } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { RegisterDto, LoginDto, AuthResponseDto } from 'src/dto/auth.dto';

@ApiTags('Authentication')
@Controller('api/auth')
export class AuthController{

    constructor(@Inject("AUTH-SERVICE") private readonly authClient:ClientProxy) {}

    @Get('test')
    async getHello() {
        return await firstValueFrom( this.authClient.send("auth-hello", {message: "From Api gateway"}))
    }

    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiBody({ type: RegisterDto })
    @ApiResponse({ status: 201, description: 'User registered successfully', type: AuthResponseDto })
    @ApiResponse({ status: 400, description: 'Bad request' })
    @ApiResponse({ status: 409, description: 'User already exists' })
    async register(@Body() registerDto: RegisterDto) {
        try {
            return await firstValueFrom(this.authClient.send("register", registerDto));
        } 
        catch (err) {
            throw new HttpException(
                err.message || 'Registration failed',
                err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }

    @Post('login')
    @ApiOperation({ summary: 'Login with username and password' })
    @ApiBody({ type: LoginDto })
    @ApiResponse({ status: 200, description: 'Login successful', type: AuthResponseDto })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    async login(@Body() loginDto: LoginDto) {
        try{
            return await firstValueFrom(this.authClient.send("login", loginDto));
        }
        catch(err){
            throw new HttpException(
                err.message || 'Login failed',
                err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
}