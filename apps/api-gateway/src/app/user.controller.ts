import { Controller, Post, Body, Get, Param, OnModuleInit, Inject, ParseIntPipe, Req} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UserDto } from '@confedws/dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { get } from 'http';

@ApiTags('user')
@Controller('user')
export class UserController implements OnModuleInit {
  constructor(
    @Inject('USER_SERVICE') private readonly userClient: ClientKafka
  ) {}

  async onModuleInit() {
    // subscribe to reply topics when using request-response (required)
    this.userClient.subscribeToResponseOf('user.get');
    this.userClient.subscribeToResponseOf('user.create');
    await this.userClient.connect();
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async createUser(@Body() payload: UserDto) {
    // send returns Observable -> convert to Promise
    return lastValueFrom(this.userClient.send('user.create', payload));
  }

    @Get('check')
  @UseGuards(JwtAuthGuard)
  async checkToken(@Req() request: any) {
    // JwtAuthGuard attaches the decoded token here
    const userData = request.user;

    return {
      status: 1,
      message: 'Token valid',
      user: userData, // decoded token payload
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'User list' })
  @ApiResponse({ status: 201, description: 'Getting user list successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async getUser(@Param('id', ParseIntPipe) id: number): Promise<UserDto> {
    //return lastValueFrom(this.userClient.send('user.get', { id }));
    return lastValueFrom(this.userClient.send('user.get', { id }));
  }
}
