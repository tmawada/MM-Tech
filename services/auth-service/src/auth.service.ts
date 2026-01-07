import { ConflictException, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { ClientProxy, RpcException } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import { RegisterDto } from "./dto/register.dto";
import * as bcrypt from "bcrypt";
import { LoginDTO } from "./dto/login.dto";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {

  constructor(
    @Inject("USER-SERVICE") private readonly usersClient: ClientProxy,
    private jwtService: JwtService
  ) {}

  async login(loginDTO: LoginDTO) {

    const user = await firstValueFrom(this.usersClient.send("find-by-username", loginDTO.username
    ));

    console.log("User res di auth: ", user)

    if (!user){
      throw new RpcException({
        message: "Invalid credentials",
        statusCode: 401,
      });
    }

    const isValid = await bcrypt.compare(loginDTO.password, user.password);
    
    if (!isValid) {
      throw new RpcException({
        statusCode: 401,
        message: "Invalid credentials"
      });
    }

    const payload = {sub: user.id, username: user.username, role: user.role, email: user.email}

    const token = this.jwtService.sign(payload)

    return{
      message: "Login successful",
      token: token
    }
  }

  async register(registerDto: RegisterDto) {
    try {
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);

      const user = await firstValueFrom(
        this.usersClient.send("create-user", {
          ...registerDto,
          password: hashedPassword,
        })
      );

      return {
        message: "User registered successfully",
        user,
      };
    } 
    catch (error) {
      throw new RpcException({
        statusCode: error.statusCode || 500,
        message: error.message || "Registration failed"
      });
    }
  }

  async validateToken(payload:{token:string}) {
    try{
      // console.log("Cek token:", payload.token);
      const decoded = this.jwtService.verify(payload.token);
      
      return {
        valid: true, 
        userId: decoded.sub, 
        username: decoded.username,
        role: decoded.role
      }
    }
    catch(err) {
      console.warn("JWT verify error:", err?.message || err);
      return {valid: false, userId: null, username: null, role: null}
    }

  }

  getHello(body : {message: string}): string {
    return `${body.message}, Hello From Auth Service`;
  }

}

