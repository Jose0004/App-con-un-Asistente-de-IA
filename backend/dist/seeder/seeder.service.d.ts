import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Role } from '../roles/role.entity';
import { UsersService } from '../users/users.service';
export declare class SeederService {
    private cfg;
    private rolesRepo;
    private users;
    private readonly logger;
    constructor(cfg: ConfigService, rolesRepo: Repository<Role>, users: UsersService);
    seed(): Promise<void>;
}
