import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
  });

  it('should list all communities', () => {
    const result = controller.findAll();
    expect(result.length).toBeGreaterThanOrEqual(2);
  });

  it('should filter communities by search query', () => {
    const result = controller.findAll('garissa');
    expect(result.length).toBe(1);
    expect(result[0].name).toContain('Garissa');
  });

  it('should return a single community by id', () => {
    const community = controller.findOne('1');
    expect(community.id).toBe('1');
  });

  it('should throw NotFoundException (404) when id is missing', () => {
    expect(() => controller.findOne('999')).toThrow(NotFoundException);
  });

  it('should create a new community', () => {
    const created = controller.create({
      name: 'Dadaab Builders',
      description: 'Refugee tech builders',
      type: 'public',
    });
    expect(created.name).toBe('Dadaab Builders');
    expect(created.id).toBeDefined();
    expect(created.createdAt).toBeDefined();
  });
});
