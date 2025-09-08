import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from '../roles/role.entity';
import { UsersModule } from '../users/users.module';
import { SeederService } from './seeder.service';

@Module({
  imports: [TypeOrmModule.forFeature([Role]), UsersModule],
  providers: [SeederService],
  exports: [SeederService]
})
export class SeederModule {}