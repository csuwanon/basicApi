import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Product } from './entities/product.entity';
import { ProductType } from './entities/product-type.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    private dataSource: DataSource, // จำเป็นสำหรับการทำ Raw Query
    @InjectRepository(ProductType)
    private productTypeRepository: Repository<ProductType>,
  ) { }

  // --- แนวทางที่ 1: TypeORM ---
  async findAllOrm() {
    // โค้ดสั้น อ่านง่าย และ NestJS จัดการ JOIN ให้ผ่านคำสั่ง relations
    return await this.productRepository.find({ relations: ['productType'] });
  }

  async findOneOrm(id: number) {
    // แบบ TypeORM: ใช้ findOne และระบุเงื่อนไขใน where
    // relations ช่วยให้ดึงข้อมูลประเภทสินค้ามาด้วยอัตโนมัติ
    return await this.productRepository.findOne({
      where: { id },
      relations: ['productType']
    });
  }

  // --- แนวทางที่ 2: Raw Query ---
  async findAllRaw() {
    // ต้องเขียน SQL เองทั้งหมด แต่ควบคุมประสิทธิภาพได้ 100%
    const sql = `
      SELECT p.id, p.name, p.price, p.product_type_id, t.name as type_name 
      FROM d_product p
      LEFT JOIN c_product_type t ON p.product_type_id = t.id
    `;
    return await this.dataSource.query(sql);
  }

  async findOneRaw(id: number) {
    // แบบ Raw Query: ใช้ SQL SELECT พร้อมเงื่อนไข WHERE
    // สำคัญ: ใช้ $1 หรือ ? (Binding) เพื่อความปลอดภัย
    console.log('test')
    const sql = `
    SELECT p.*, t.name as type_name 
    FROM d_product p
    LEFT JOIN c_product_type t ON p.product_type_id = t.id
    WHERE p.id = ?
  `;
    const result = await this.dataSource.query(sql, [id]);
    return result[0]; // คืนค่า Object ตัวแรกจาก Array ผลลัพธ์
  }

  async createProductType(data: Partial<ProductType>) {
    const newProductType = this.productTypeRepository.create(data);
    return await this.productTypeRepository.save(newProductType);
  }

  //เดิม async create(data: Partial<Product>) {
  async create(data: Product) {
    const newProduct = this.productRepository.create(data);
    return await this.productRepository.save(newProduct);
  }

  // --- แบบ TypeORM ---
  // async updateOrm(id: number, updateData: Partial<Product>)
  async updateOrm(id: number, updateData: Product) {
    // TypeORM จัดการให้หมด ไม่ว่า Client จะส่งมาอัปเดตแค่ 1 ฟิลด์ หรือทุกฟิลด์
    await this.productRepository.update(id, updateData);

    // ดึงข้อมูลที่อัปเดตเสร็จแล้วกลับคืนไป
    return await this.findOneOrm(id);
  }

  // --- แบบ Raw Query ---
  // เพื่อให้ Trainee เข้าใจง่าย เราจะกำหนดให้ต้องส่ง name และ price มาอัปเดต
  async updateRaw(id: number, name: string, price: number) {
    const sql = `
        UPDATE d_product 
        SET name = ?, price = ? 
        WHERE id = ?
      `;

    // รันคำสั่งอัปเดต
    await this.dataSource.query(sql, [name, price, id]);

    // ดึงข้อมูลที่อัปเดตเสร็จแล้วกลับคืนไป
    return await this.findOneRaw(id);
  }


  async remove(id: number) {
    return await this.productRepository.delete(id);
  }
}