import { CommunitiesService } from './communities.service';
import type { CreateCommunityDto, UpdateCommunityDto } from './community.interface';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(search?: string): import("./community.interface").Community[];
    findOne(id: string): import("./community.interface").Community;
    create(body: CreateCommunityDto): import("./community.interface").Community;
    update(id: string, body: UpdateCommunityDto): import("./community.interface").Community;
    remove(id: string): {
        deleted: boolean;
        id: string;
    };
}
