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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToursController = void 0;
const common_1 = require("@nestjs/common");
const tours_service_1 = require("./tours.service");
const create_tour_dto_1 = require("./dto/create-tour.dto");
const update_tour_dto_1 = require("./dto/update-tour.dto");
const jwt_guard_1 = require("../auth/jwt.guard");
const casl_1 = require("../casl");
const tour_entity_1 = require("./tour.entity");
let ToursController = class ToursController {
    constructor(toursService) {
        this.toursService = toursService;
    }
    create(dto) {
        return this.toursService.create(dto);
    }
    findAll() {
        return this.toursService.findAll();
    }
    update(id, dto) {
        return this.toursService.update(+id, dto);
    }
    remove(id) {
        return this.toursService.remove(+id);
    }
};
exports.ToursController = ToursController;
__decorate([
    (0, common_1.Post)(),
    (0, casl_1.CheckPolicies)((ability) => ability.can('create', tour_entity_1.Tour)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tour_dto_1.CreateTourDto]),
    __metadata("design:returntype", void 0)
], ToursController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, casl_1.CheckPolicies)((ability) => ability.can('read', tour_entity_1.Tour)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ToursController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, casl_1.CheckPolicies)((ability) => ability.can('update', tour_entity_1.Tour)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_tour_dto_1.UpdateTourDto]),
    __metadata("design:returntype", void 0)
], ToursController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, casl_1.CheckPolicies)((ability) => ability.can('delete', tour_entity_1.Tour)),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ToursController.prototype, "remove", null);
exports.ToursController = ToursController = __decorate([
    (0, common_1.Controller)('tours'),
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard, casl_1.PoliciesGuard),
    __metadata("design:paramtypes", [tours_service_1.ToursService])
], ToursController);
//# sourceMappingURL=tours.controller.js.map