import { Role } from '../roles/role.entity';
export declare class User {
    id: number;
    nombre: string;
    email: string;
    password: string;
    roles: Role[];
}
