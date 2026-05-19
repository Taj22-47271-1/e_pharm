import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { Supplier } from '../../suppliers/supplier.entity';
import { Cart } from '../../cart/entities/cart.entity';
import { Order } from '../../orders/entities/order.entity';

@Entity('medicines')
export class Medicine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  category: string;

  @Column('decimal')
  price: number;

  @Column()
  quantity: number;

  @Column({ type: 'date', nullable: true })
  expiryDate: string;

  @Column({ nullable: true })
  imageUrl: string;

  @ManyToOne(() => Supplier, supplier => supplier.medicines, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  supplier: Supplier;

  @OneToMany(() => Cart, cart => cart.medicine)
  cartItems: Cart[];

  @OneToMany(() => Order, order => order.medicine)
  orders: Order[];
}