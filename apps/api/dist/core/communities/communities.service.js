"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitiesService = void 0;
const common_1 = require("@nestjs/common");
let CommunitiesService = class CommunitiesService {
    communities = [
        {
            id: '1',
            name: 'Garissa Tech Hub',
            description: 'Full-stack developers and innovators in Garissa',
            type: 'hub',
            createdAt: new Date().toISOString(),
        },
        {
            id: '2',
            name: 'PLP MERN Cohort',
            description: 'Peer learning community for MERN stack engineers',
            type: 'public',
            createdAt: new Date().toISOString(),
        },
    ];
    findAll(search) {
        if (!search || !search.trim()) {
            return this.communities;
        }
        const term = search.trim().toLowerCase();
        return this.communities.filter((c) => c.name.toLowerCase().includes(term));
    }
    findOne(id) {
        const community = this.communities.find((c) => c.id === id);
        if (!community) {
            throw new common_1.NotFoundException(`Community with id "${id}" not found`);
        }
        return community;
    }
    create(dto) {
        const newCommunity = {
            id: String(Date.now()),
            name: dto.name,
            description: dto.description,
            type: dto.type || 'public',
            createdAt: new Date().toISOString(),
        };
        this.communities.push(newCommunity);
        return newCommunity;
    }
    update(id, dto) {
        const community = this.findOne(id);
        Object.assign(community, dto);
        return community;
    }
    remove(id) {
        const index = this.communities.findIndex((c) => c.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException(`Community with id "${id}" not found`);
        }
        this.communities.splice(index, 1);
        return { deleted: true, id };
    }
};
exports.CommunitiesService = CommunitiesService;
exports.CommunitiesService = CommunitiesService = __decorate([
    (0, common_1.Injectable)()
], CommunitiesService);
//# sourceMappingURL=communities.service.js.map