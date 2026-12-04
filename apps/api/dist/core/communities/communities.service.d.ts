import { Community, CreateCommunityDto, UpdateCommunityDto } from './community.interface';
export declare class CommunitiesService {
    private communities;
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(dto: CreateCommunityDto): Community;
    update(id: string, dto: UpdateCommunityDto): Community;
    remove(id: string): {
        deleted: boolean;
        id: string;
    };
}
