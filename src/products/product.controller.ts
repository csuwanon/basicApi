import { Controller, Get, Post, Delete, Param, Body, ParseIntPipe, Patch } from '@nestjs/common';
import { ProductService } from './product.service';
import { Product } from './entities/product.entity';

import { ProductType } from './entities/product-type.entity';
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  // ทดสอบยิง: GET /products/orm
  @Get('orm')
  async getProductsOrm() {
    return await this.productService.findAllOrm();
  }

  // ค้นหาแบบ ORM: GET /products/orm/1
  @Get('orm/:id')
  async getOneOrm(@Param('id', ParseIntPipe) id: number) {
    return await this.productService.findOneOrm(id);
  }

  // ทดสอบยิง: GET /products/raw
  @Get('raw')
  async getProductsRaw() {
    return await this.productService.findAllRaw();
  }

  // ค้นหาแบบ Raw: GET /products/raw/1
  @Get('raw/:id')
  async getOneRaw(@Param('id', ParseIntPipe) id: number) {
    return await this.productService.findOneRaw(id);
  }

  // ทดสอบยิง: POST /products
  @Post()
  //เดิม   async createProduct(@Body() data: Partial<Product>)
  async createProduct(@Body() data: Product) {
    return await this.productService.create(data);
  }

  // ทดสอบยิง: POST /products/type
  @Post('type')
  async createProductType(@Body() data: Partial<ProductType>) {
    return await this.productService.createProductType(data);
  }

  // อัปเดตแบบ ORM: PATCH /products/orm/1
  @Patch('orm/:id')
  async updateProductOrm(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: Product, // รับข้อมูลอะไรมาก็ได้ที่ตรงกับ Product
  ) {
    return await this.productService.updateOrm(id, updateData);
  }

  // อัปเดตแบบ Raw: PATCH /products/raw/1
  @Patch('raw/:id')
  async updateProductRaw(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: { name: string; price: number }, // ดักรับแค่ name และ price
  ) {
    return await this.productService.updateRaw(id, updateData.name, updateData.price);
  }

  // ทดสอบยิง: DELETE /products/:id
  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    return await this.productService.remove(+id); // Convert id to number
  }
}