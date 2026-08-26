import { Injectable, Inject } from '@nestjs/common';
import type { IActivityRepository } from '../domain/repositories/activity.repository.interface';
import { Activity } from '../domain/entities/activity.entity';

@Injectable()
export class GetAllActivitiesUseCase {
  constructor(
    @Inject('IActivityRepository')
    private readonly activityRepository: IActivityRepository,
  ) {}

  async execute(): Promise<Activity[]> {
    return this.activityRepository.findAll();
  }
}
