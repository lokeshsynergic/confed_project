import { Controller, Post, Body, Get, Param, OnModuleInit, Inject } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('order')
@Controller('order')
export class OrderController implements OnModuleInit {
  constructor(
    @Inject('ORDER_SERVICE') private readonly orderClient: ClientKafka
  ) {}

  async onModuleInit() {
    // subscribe to reply topics when using request-response (required)
    this.orderClient.subscribeToResponseOf('order.get');
    this.orderClient.subscribeToResponseOf('order.create');
    await this.orderClient.connect();
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({ status: 201, description: 'Order created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async createOrder(@Body() payload: any) {
    // send returns Observable -> convert to Promise
    return lastValueFrom(this.orderClient.send('order.create', payload));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Order list' })
  @ApiResponse({ status: 201, description: 'Getting order list successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  async getOrder(@Param('id') id: string) {
    return lastValueFrom(this.orderClient.send('order.get', { id }));
  }
}