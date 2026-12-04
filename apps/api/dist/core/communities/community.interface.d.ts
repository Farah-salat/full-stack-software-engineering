export interface Community {
    id: string;
    name: string;
    description: string;
    type: string;
    createdAt: string;
}
export interface CreateCommunityDto {
    name: string;
    description: string;
    type: string;
}
export interface UpdateCommunityDto {
    name?: string;
    description?: string;
    type?: string;
}
