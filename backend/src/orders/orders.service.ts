import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { Cart } from '../cart/entities/cart.entity';
import { Medicine } from '../medicines/entities/medicine.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,

    @InjectRepository(Medicine)
    private readonly medicineRepository: Repository<Medicine>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async placeOrder(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const cartItems = await this.cartRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      relations: ['medicine', 'user'],
    });

    if (cartItems.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    for (const item of cartItems) {
      const medicine = await this.medicineRepository.findOne({
        where: {
          id: item.medicine.id,
        },
      });

      if (!medicine) {
        throw new NotFoundException('Medicine not found');
      }

      const order = this.orderRepository.create({
        user,
        medicine,
        quantity: Number(item.quantity),
      });

      await this.orderRepository.save(order);
    }

    await this.cartRepository.remove(cartItems);

    return {
      message: 'Order placed successfully and cart cleared',
    };
  }

  async getMyOrders(userId: number) {
    return this.orderRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      relations: ['medicine', 'user'],
      order: {
        id: 'DESC',
      },
    });
  }

  async getAllOrdersForAdmin() {
    return this.orderRepository.find({
      relations: ['medicine', 'user'],
      order: {
        id: 'DESC',
      },
    });
  }
}