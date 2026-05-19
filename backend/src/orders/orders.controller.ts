import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @UseGuards(JwtAuthGuard)
  @Post('place')
  placeOrder(@Req() req) {
    return this.ordersService.placeOrder(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-orders')
  getMyOrders(@Req() req) {
    return this.ordersService.getMyOrders(req.user.userId);
  }

  @Get('admin/all')
  getAllOrdersForAdmin() {
    return this.ordersService.getAllOrdersForAdmin();
  }
}