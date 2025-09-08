import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tour } from './tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';

@Injectable()
export class ToursService {
  constructor(@InjectRepository(Tour) private repo: Repository<Tour>) {}

  create(dto: CreateTourDto) {
    const tour = this.repo.create(dto);
    return this.repo.save(tour);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const tour = await this.repo.findOne({ where: { id } });
    if (!tour) throw new NotFoundException('Tour no encontrado');
    return tour;
  }

  async update(id: number, dto: UpdateTourDto) {
    const tour = await this.findOne(id);
    Object.assign(tour, dto);
    return this.repo.save(tour);
  }

  async remove(id: number) {
    const tour = await this.findOne(id);
    await this.repo.remove(tour);
    return { deleted: true };
  }
}