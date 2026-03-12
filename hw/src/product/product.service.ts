import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}

  async create(
    createProductDto: CreateProductDto,
  ): Promise<{ message: string }> {
    const product = this.productRepository.create(createProductDto);
    await this.productRepository.save(product);
    return { message: 'Product created' };
  }

  async findAll(): Promise<Product[]> {
    const products = await this.productRepository.find();
    return products;
  }

  async findOne(id: number): Promise<Product | { message: string }> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) return { message: 'Product not found' };

    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<{ message: string }> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      return { message: 'Product not found' };
    }

    await this.productRepository.update(id, updateProductDto);

    return { message: 'Product updated' };
  }

  async remove(id: number): Promise<{ message: string }> {
    const product = await this.productRepository.findOne({ where: { id } });

    if (!product) {
      return { message: 'Product not found' };
    }

    await this.productRepository.delete(id);

    return { message: 'Product deleted' };
  }
}
