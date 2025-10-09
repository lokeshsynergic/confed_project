import { Controller, Post, Body, OnModuleInit, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Controller('auth')
export class AuthController implements OnModuleInit {
  constructor(@Inject('AUTH_SERVICE') private readonly authClient: ClientKafka) {}

  async onModuleInit() {
    this.authClient.subscribeToResponseOf('auth.login');
    this.authClient.subscribeToResponseOf('auth.signup');
    await this.authClient.connect();
  }

  @Post('login')
  async login(@Body() data: any) {
    return lastValueFrom(this.authClient.send('auth.login', data));
  }

  @Post('signup')
  async signup(@Body() data: any) {
    return lastValueFrom(this.authClient.send('auth.signup', data));
  }
}
