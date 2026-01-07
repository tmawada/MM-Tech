import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDto } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern('auth-hello')
  async getHello(@Payload() body: {message: string}){
    return this.authService.getHello(body);
  }

  @MessagePattern('register')
  async register(data: RegisterDto) {
    return await this.authService.register(data);
  }

  @MessagePattern('login')
  async login(data: LoginDTO) {
    return await this.authService.login(data);
  }

  @MessagePattern('validate-token')
  async validateToken(@Payload() payload:{token:string}){
    return await this.authService.validateToken(payload);
  }

}