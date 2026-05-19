import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { MedicinesModule } from './medicines/medicines.module';
import { OrdersModule } from './orders/orders.module';
import { CartModule } from './cart/cart.module';
import { MailModule } from './mail/mail.module';

import { User } from './users/entities/user.entity';
import { Medicine } from './medicines/entities/medicine.entity';
import { Order } from './orders/entities/order.entity';
import { Cart } from './cart/entities/cart.entity';
import { Supplier } from './suppliers/supplier.entity';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,

      entities: [User, Supplier, Medicine, Order, Cart],

      synchronize: true,
    }),

    AuthModule,
    UsersModule,
    SuppliersModule,
    MedicinesModule,
    OrdersModule,
    CartModule,
    MailModule,
  ],
})
export class AppModule {}