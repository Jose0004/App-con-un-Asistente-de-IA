import { Repository } from 'typeorm';
import { Tour } from './tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
export declare class ToursService {
    private repo;
    constructor(repo: Repository<Tour>);
    create(dto: CreateTourDto): Promise<Tour>;
    findAll(): Promise<Tour[]>;
    findOne(id: number): Promise<Tour>;
    update(id: number, dto: UpdateTourDto): Promise<Tour>;
    remove(id: number): Promise<{
        deleted: boolean;
    }>;
}
