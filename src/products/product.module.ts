import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { Product } from './entities/product.entity';
import { ProductType } from './entities/product-type.entity';

@Module({
  // ขาดบรรทัดนี้ Service จะหา Repository ไม่เจอ
  imports: [TypeOrmModule.forFeature([Product, ProductType])],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}