import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({ example: 'John', description: 'User name' })
  name!: string;
  @ApiProperty({ example: 'john@example.com', description: 'User email' })
  email!: string;
}

export const USER_TOPICS = {
  CREATE: 'user.create',
  GET: 'user.get'
};