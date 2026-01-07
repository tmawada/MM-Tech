import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthController } from './app/auth/auth.controller';
import { UsersController } from './app/users/users.controller';
import { PostController } from './app/product/post.controller';

@Module({
  imports:[
    ClientsModule.register([
      {
        name: "AUTH-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "auth-service",
          port: 3001,
        }
      },
      {
        name: "USER-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "user-service",
          port: 3002,
        }
      },
      {
        name: "POST-SERVICE",
        transport: Transport.TCP,
        options:{
          host: "post-service",
          port: 3003,
        }
      },
    ])
  ],
  controllers: [AppController, AuthController, UsersController, PostController],
  providers: [AppService],
})
export class AppModule {}