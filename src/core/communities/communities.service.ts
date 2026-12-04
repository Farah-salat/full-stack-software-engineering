import { Injectable, NotFoundException } from '@nestjs/common';
import {
  Community,
  CreateCommunityDto,
  UpdateCommunityDto,
} from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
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

  update(id: string, dto: UpdateCommunityDto): Community {
    const community = this.findOne(id);
    Object.assign(community, dto);
    return community;
  }

  remove(id: string): { deleted: boolean; id: string } {
    const index = this.communities.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    this.communities.splice(index, 1);
    return { deleted: true, id };
  }
}
