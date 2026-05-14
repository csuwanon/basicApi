import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ProductType } from './product-type.entity';

@Entity('d_product')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  name: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ name: 'product_type_id', nullable: true })
  productTypeId: number;

  // เชื่อมโยงกลับไปที่ตารางประเภทสินค้า
  @ManyToOne(() => ProductType, (type) => type.products)
  @JoinColumn({ name: 'product_type_id' })
  productType: ProductType;
}