import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({
    description: 'Username for the new account',
    example: 'MM24-2',
    minLength: 3,
  })
  username: string;

  @ApiProperty({
    description: 'Email address',
    example: 'mm242@gmail.com',
    format: 'email',
  })
  email: string;

  @ApiProperty({
    description: 'Password for the account',
    example: 'MM123456',
    minLength: 6,
  })
  password: string;

  @ApiProperty({
    description: 'User role',
    example: 'user',
    enum: ['user', 'admin'],
    default: 'user',
  })
  role?: string;
}

export class LoginDto {
  @ApiProperty({
    description: 'Username',
    example: 'MM24-2',
  })
  username: string;

  @ApiProperty({
    description: 'Password',
    example: 'MM123456',
  })
  password: string;
}

export class AuthResponseDto {
  @ApiProperty({
    description: 'Success message',
    example: 'Login successful',
  })
  message: string;

  @ApiProperty({
    description: 'JWT token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  token: string;
}
