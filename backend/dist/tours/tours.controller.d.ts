import { ToursService } from './tours.service';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { Tour } from './tour.entity';
export declare class ToursController {
    private readonly toursService;
    constructor(toursService: ToursService);
    create(dto: CreateTourDto): Promise<Tour>;
    findAll(): Promise<Tour[]>;
    update(id: string, dto: UpdateTourDto): Promise<Tour>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
