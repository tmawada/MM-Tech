import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { IS_PUBLIC_KEY } from '../../decorators/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    @Inject("AUTH-SERVICE") private readonly authClient: ClientProxy,
    private reflector: Reflector
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }
  
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers['authorization'] as string;
    
    if (!authHeader) {
      throw new UnauthorizedException("Missing token!");
    }
    
    const token = authHeader.split(" ")[1]?.trim();
    
    if (!token) {
      throw new UnauthorizedException("Invalid token format!");
    }

    const res = await firstValueFrom(this.authClient.send("validate-token", { token }));

    if (!res?.valid) {
      throw new UnauthorizedException("Invalid Token!");
    }

    req.user = {
      userId: res.userId,
      username: res.username,
      role: res.role
    };
    
    return true;
  }
}