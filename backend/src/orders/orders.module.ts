import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

import { Order } from './entities/order.entity';
import { Cart } from '../cart/entities/cart.entity';
import { Medicine } from '../medicines/entities/medicine.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Cart, Medicine, User]),

    JwtModule.register({
      secret: process.env.JWT_SECRET || 'pharmacy_customer_secret',
      signOptions: {
        expiresIn: '1d',
      },
    }),
  ],

  controllers: [OrdersController],

  providers: [OrdersService],
})
export class OrdersModule {}