import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  @MessagePattern('user.get1')
  handleUserFetched(@Payload() payload: any) {
    const msg = payload?.value ?? payload;
    console.log('[email] user.get event:', msg);
    // pretend to send email
    //return { ok: true };
  }

  @MessagePattern('user.create1')
  handleUserCreated(@Payload() payload: any) {
    const msg = payload?.value ?? payload;
    console.log('[email] user.created event:', msg);
    // pretend to send email
    return { ok: true };
  }
}
