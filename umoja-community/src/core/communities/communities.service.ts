import { Injectable, NotFoundException } from '@nestjs/common';
import { Community, CreateCommunityDto } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    {
      id: '1',
      name: 'Umoja Developers Nairobi',
      description: 'Full-stack engineers collaborating across Kenya',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'NestJS Builders',
      description: 'Backend architecture and TypeScript peer group',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }
    const term = search.trim().toLowerCase();
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const newCommunity: Community = {
      id: String(Date.now()),
      name: dto.name,
      description: dto.description,
      type: dto.type || 'public',
      createdAt: new Date().toISOString(),
    };
    this.communities.push(newCommunity);
    return newCommunity;
  }
}
