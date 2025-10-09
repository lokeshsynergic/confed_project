import { Controller, Inject } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
  Ctx,
  KafkaContext,
  ClientKafka,
} from '@nestjs/microservices';
import { AppService } from './app.service';
import { UserDto } from '@confedws/dto';
import { JwtService } from '@nestjs/jwt';

@Controller()
export class AppController {
  constructor(
    @Inject('ORDERS_SERVICE') private readonly orderClient: ClientKafka,
    private readonly userService: AppService,private readonly jwtService: JwtService
  ) {}
  async onModuleInit() {
    this.orderClient.subscribeToResponseOf('order.get_user_order');
    await this.orderClient.connect();
  }
  // request-response (Client.send) handler
  @MessagePattern('user.get')
  getUser(@Payload() payload: any, @Ctx() context: KafkaContext) {
    const msg = payload?.value ?? payload;
    console.log('user-service user.get', msg);
    // mock response:
    //return { id: msg.id, name: 'Alice (from user-service)' };
    /*
    const orders = this.orderClient.send('order.get_user_order', {});

    return {
      users: [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
      ],
      orders,
    }; */
    return this.userService.getUser(msg.id);
  }
 
  @MessagePattern('user.create')
    async createUser(@Payload() payload: any) {
      const msg = payload?.value ?? payload;

      // 1️⃣ Check if user already exists
      const existingUser = await this.userService.findByUserId(msg.userid);
      let user;

      if (existingUser) {
        user = existingUser;
      } else {
        // 2️⃣ Insert new user
        user = await this.userService.createUser(msg);
      }

      // 3️⃣ Generate JWT Token
      const token = this.jwtService.sign({
        id: user.id,
        userid: user.userid,
        email: user.email,
      });

      // 4️⃣ Prepare response
      const response = {
        status: 1,
        message: existingUser ? 'User already exists' : 'success',
        userid: user.userid,
        id: user.id,
        token, // ✅ new JWT token
      };

    return JSON.parse(JSON.stringify(response));
  }
  // @MessagePattern('user.create')
  // async createUser(@Payload() payload: any) {
  //   const msg = payload?.value ?? payload;

  //   // 1️⃣ Check if user already exists
  //   const existingUser = await this.userService.findByUserId(msg.userid);
  //   if (existingUser) {
  //     // user already exists → return error
  //     return {
  //       status: 1,
  //       message: 'User already exists',
  //       userid: existingUser.userid,
  //       id: existingUser.id,
  //     };
  //   }

  //   // 2️⃣ Insert new user
  //   const createdUser = await this.userService.createUser(msg);

  //   // 3️⃣ Prepare response
  //   const response = {
  //     status: 1,
  //     message: 'success',
  //     userid: createdUser.userid,
  //     id: createdUser.id,
  //   };

  //   // ✅ ensure proper serialization
  //   return JSON.parse(JSON.stringify(response));
  // }
}
