"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeederService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeederService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const config_1 = require("@nestjs/config");
const role_entity_1 = require("../roles/role.entity");
const users_service_1 = require("../users/users.service");
let SeederService = SeederService_1 = class SeederService {
    constructor(cfg, rolesRepo, users) {
        this.cfg = cfg;
        this.rolesRepo = rolesRepo;
        this.users = users;
        this.logger = new common_1.Logger(SeederService_1.name);
    }
    async seed() {
        const needed = ['admin', 'editor'];
        for (const name of needed) {
            const exists = await this.rolesRepo.findOne({ where: { name } });
            if (!exists) {
                await this.rolesRepo.save(this.rolesRepo.create({ name }));
                this.logger.log(`Role created: ${name}`);
            }
        }
        const email = this.cfg.get('ADMIN_EMAIL');
        const pass = this.cfg.get('ADMIN_PASSWORD');
        const nombre = this.cfg.get('ADMIN_NAME') || 'Admin';
        const admin = await this.users.findByEmail(email);
        if (!admin) {
            await this.users.createUser(nombre, email, pass, ['admin']);
            this.logger.log(`Admin user created: ${email}`);
        }
        else {
            this.logger.log(`Admin user exists: ${email}`);
        }
    }
};
exports.SeederService = SeederService;
exports.SeederService = SeederService = SeederService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(role_entity_1.Role)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        typeorm_2.Repository,
        users_service_1.UsersService])
], SeederService);
//# sourceMappingURL=seeder.service.js.map