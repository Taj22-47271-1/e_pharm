import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Medicine } from './entities/medicine.entity';
import { Supplier } from '../suppliers/supplier.entity';

@Injectable()
export class MedicinesService {
  constructor(
    @InjectRepository(Medicine)
    private readonly medicineRepository: Repository<Medicine>,

    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,
  ) {}

  async create(body: any, imageUrl: string | null) {
    let supplier = null;

    if (body.supplierId) {
      supplier = await this.supplierRepository.findOne({
        where: { id: Number(body.supplierId) },
      });
    }

    const medicine = this.medicineRepository.create({
      name: body.name,
      category: body.category,
      price: Number(body.price),
      quantity: Number(body.quantity),
      expiryDate: body.expiryDate || null,
      imageUrl,
      supplier,
    });

    return this.medicineRepository.save(medicine);
  }

  async findAll() {
    return this.medicineRepository.find({
      relations: ['supplier'],
      order: {
        id: 'DESC',
      },
    });
  }

  async findOne(id: number) {
    const medicine = await this.medicineRepository.findOne({
      where: { id },
      relations: ['supplier'],
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    return medicine;
  }

  async update(id: number, body: any, imageUrl?: string) {
    const medicine = await this.findOne(id);

    medicine.name = body.name ?? medicine.name;
    medicine.category = body.category ?? medicine.category;
    medicine.price =
      body.price !== undefined ? Number(body.price) : medicine.price;
    medicine.quantity =
      body.quantity !== undefined ? Number(body.quantity) : medicine.quantity;
    medicine.expiryDate = body.expiryDate ?? medicine.expiryDate;

    if (imageUrl) {
      medicine.imageUrl = imageUrl;
    }

    if (body.supplierId) {
      const supplier = await this.supplierRepository.findOne({
        where: { id: Number(body.supplierId) },
      });

      medicine.supplier = supplier;
    }

    return this.medicineRepository.save(medicine);
  }

  async remove(id: number) {
    const medicine = await this.findOne(id);

    await this.medicineRepository.remove(medicine);

    return {
      message: 'Medicine deleted successfully',
    };
  }
}