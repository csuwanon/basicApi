import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './products/product.module';
import { Product } from './products/entities/product.entity';
import { ProductType } from './products/entities/product-type.entity';

@Module({
  imports: [
    // ตั้งค่าการเชื่อมต่อฐานข้อมูล
    TypeOrmModule.forRoot({
      type: 'mysql',            // ประเภทของ Database (XAMPP ใช้ mysql)
      host: 'localhost',        // เครื่องที่รัน Database
      port: 3306,               // พอร์ตค่าเริ่มต้นของ MySQL ใน XAMPP
      username: 'root',         // username ค่าเริ่มต้นของ XAMPP คือ root
      password: '',             // password ค่าเริ่มต้นของ XAMPP คือ ปล่อยว่างไว้
      database: 'db_product', // ชื่อ Database ที่คุณสร้างไว้ใน phpMyAdmin
      entities: [Product, ProductType], // แจ้งให้ระบบรู้จักไฟล์ Entity
    }),
    // อย่าลืม Import Module ที่เราสร้างไว้ด้วย
    ProductModule, 
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}