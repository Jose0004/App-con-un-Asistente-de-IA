import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Role } from '../roles/role.entity';
export declare class UsersService {
    private usersRepo;
    private rolesRepo;
    constructor(usersRepo: Repository<User>, rolesRepo: Repository<Role>);
    findByEmail(email: string): Promise<User>;
    createUser(nombre: string, email: string, password: string, roleNames?: string[]): Promise<User>;
}
