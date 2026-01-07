import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({
    description: 'Post title',
    example: 'Samsung Galaxy S25 Ultra',
    minLength: 1,
  })
  title: string;

  @ApiProperty({
    description: 'Post content',
    example: 'Samsung S25 Ultra adalah smartphone AI canggih yang memperkuat dominasi Samsung dalam kelas flagship, terutama bagi pengguna setia yang menginginkan fitur AI terbaru dan pengalaman S Pen premium',
    minLength: 1,
  })
  content: string;
}

export class UpdatePostDto {
  @ApiProperty({
    description: 'Post title',
    example: 'Samsung S25 ',
    required: false,
  })
  title?: string;

  @ApiProperty({
    description: 'Post content',
    example: 'Samsung S25 asdasd',
    required: false,
  })
  content?: string;
}

export class PostResponseDto {
  @ApiProperty({
    description: 'Post ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Post title',
    example: 'Samsung Galaxy S25 Ultra',
  })
  title: string;

  @ApiProperty({
    description: 'Post content',
    example: 'Samsung S25 Ultra adalah smartphone AI canggih yang memperkuat dominasi Samsung dalam kelas flagship, terutama bagi pengguna setia yang menginginkan fitur AI terbaru dan pengalaman S Pen premium',
  })
  content: string;

  @ApiProperty({
    description: 'User ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  userId: string;
}
