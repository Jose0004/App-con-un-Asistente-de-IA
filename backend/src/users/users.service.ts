import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { Role } from '../roles/role.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  async createUser(nombre: string, email: string, password: string, roleNames: string[] = []) {
    const exists = await this.findByEmail(email);
    if (exists) return exists;

    const roles = await this.rolesRepo.find({ where: { name: In(roleNames) } });
    const hash = await bcrypt.hash(password, 10);
    const user = this.usersRepo.create({ nombre, email, password: hash, roles });
    return this.usersRepo.save(user);
  }
}