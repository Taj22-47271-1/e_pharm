import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User, UserRole } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getAllSuppliers() {
    return this.userRepository.find({
      where: {
        role: UserRole.SUPPLIER,
      },
      select: ['id', 'fullName', 'email', 'role'],
    });
  }

  async createSupplierUser(body: any) {
    const existingUser = await this.userRepository.findOne({
      where: {
        email: body.email,
      },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const supplier = this.userRepository.create({
      fullName: body.fullName,
      email: body.email,
      password: hashedPassword,
      role: UserRole.SUPPLIER,
    });

    await this.userRepository.save(supplier);

    return {
      message: 'Supplier created successfully',
      supplier: {
        id: supplier.id,
        fullName: supplier.fullName,
        email: supplier.email,
        role: supplier.role,
      },
    };
  }

  async deleteSupplier(id: number) {
    const supplier = await this.userRepository.findOne({
      where: {
        id,
        role: UserRole.SUPPLIER,
      },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    await this.userRepository.remove(supplier);

    return {
      message: 'Supplier deleted successfully',
    };
  }
}