import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Role } from '../roles/role.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeederService {
  private readonly logger = new Logger(SeederService.name);
  constructor(
    private cfg: ConfigService,
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
    private users: UsersService
  ) {}

  async seed() {
    // Ensure roles
    const needed = ['admin', 'editor'];
    for (const name of needed) {
      const exists = await this.rolesRepo.findOne({ where: { name } });
      if (!exists) {
        await this.rolesRepo.save(this.rolesRepo.create({ name }));
        this.logger.log(`Role created: ${name}`);
      }
    }

    // Ensure admin
    const email = this.cfg.get('ADMIN_EMAIL');
    const pass = this.cfg.get('ADMIN_PASSWORD');
    const nombre = this.cfg.get('ADMIN_NAME') || 'Admin';
    const admin = await this.users.findByEmail(email);
    if (!admin) {
      await this.users.createUser(nombre, email, pass, ['admin']);
      this.logger.log(`Admin user created: ${email}`);
    } else {
      this.logger.log(`Admin user exists: ${email}`);
    }
  }
}