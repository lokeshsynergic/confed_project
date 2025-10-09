import { Controller } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, KafkaContext } from '@nestjs/microservices';

@Controller()
export class AppController {
  // request-response (Client.send) handler
  @MessagePattern('order.get')
  getUser(@Payload() payload: any, @Ctx() context: KafkaContext) {
    const msg = payload?.value ?? payload;
    console.log('order-service order.get', msg);
    // mock response:
    return { id: msg.id, name: 'Product List (from order-service)' };
  }

  // event-style (no reply) or could also return if desired
  @MessagePattern('order.create')
  createUser(@Payload() payload: any) {
    const msg = payload?.value ?? payload;
    console.log('order-service order.create', msg);
    // store user & return created result (reply to requester)
    return { id: Date.now().toString(), ...msg };
  }

  @MessagePattern('order.get_user_order')
  getOrders() {
    return [
      { id: 101, item: 'Book' },
      { id: 102, item: 'Laptop' },
    ];
  }
}
