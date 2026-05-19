import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cart } from './entities/cart.entity';
import { User } from '../users/entities/user.entity';
import { Medicine } from '../medicines/entities/medicine.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Medicine)
    private readonly medicineRepository: Repository<Medicine>,
  ) {}

  async addToCart(userId: number, medicineId: number, quantity: number) {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const medicine = await this.medicineRepository.findOne({
      where: { id: medicineId },
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    if (Number(medicine.quantity) < quantity) {
      throw new BadRequestException('Not enough stock');
    }

    let cartItem = await this.cartRepository.findOne({
      where: {
        user: { id: userId },
        medicine: { id: medicineId },
      },
      relations: ['user', 'medicine'],
    });

    medicine.quantity = Number(medicine.quantity) - quantity;
    await this.medicineRepository.save(medicine);

    if (cartItem) {
      cartItem.quantity = Number(cartItem.quantity) + quantity;
      return this.cartRepository.save(cartItem);
    }

    cartItem = this.cartRepository.create({
      user,
      medicine,
      quantity,
    });

    return this.cartRepository.save(cartItem);
  }

  async getCart(userId: number) {
    return this.cartRepository.find({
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

  async updateQuantity(id: number, quantity: number) {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be greater than 0');
    }

    const cartItem = await this.cartRepository.findOne({
      where: { id },
      relations: ['medicine'],
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    const oldQuantity = Number(cartItem.quantity);
    const newQuantity = Number(quantity);
    const difference = newQuantity - oldQuantity;

    const medicine = await this.medicineRepository.findOne({
      where: {
        id: cartItem.medicine.id,
      },
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    if (difference > 0) {
      if (Number(medicine.quantity) < difference) {
        throw new BadRequestException('Not enough stock');
      }

      medicine.quantity = Number(medicine.quantity) - difference;
    }

    if (difference < 0) {
      medicine.quantity = Number(medicine.quantity) + Math.abs(difference);
    }

    await this.medicineRepository.save(medicine);

    cartItem.quantity = newQuantity;

    return this.cartRepository.save(cartItem);
  }

  async removeFromCart(id: number) {
    const cartItem = await this.cartRepository.findOne({
      where: { id },
      relations: ['medicine'],
    });

    if (!cartItem) {
      throw new NotFoundException('Cart item not found');
    }

    const medicine = await this.medicineRepository.findOne({
      where: {
        id: cartItem.medicine.id,
      },
    });

    if (medicine) {
      medicine.quantity =
        Number(medicine.quantity) + Number(cartItem.quantity);

      await this.medicineRepository.save(medicine);
    }

    await this.cartRepository.delete(id);

    return {
      message: 'Cart item removed successfully',
    };
  }
}