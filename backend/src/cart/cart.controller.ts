import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  addToCart(@Req() req, @Body() body: any) {
    return this.cartService.addToCart(
      req.user.userId,
      Number(body.medicineId),
      Number(body.quantity),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  getCart(@Req() req) {
    return this.cartService.getCart(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateQuantity(@Param('id') id: string, @Body() body: any) {
    return this.cartService.updateQuantity(
      Number(id),
      Number(body.quantity),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  removeFromCart(@Param('id') id: string) {
    return this.cartService.removeFromCart(Number(id));
  }
}