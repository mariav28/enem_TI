import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import type { IActivityRepository } from '../domain/repositories/activity.repository.interface';
import { Activity } from '../domain/entities/activity.entity';

@Injectable()
export class GetActivityByIdUseCase {
  constructor(
    @Inject('IActivityRepository')
    private readonly activityRepository: IActivityRepository,
  ) {}

  async execute(id: string): Promise<Activity> {
    const activity = await this.activityRepository.findById(id);
    if (!activity) {
      throw new NotFoundException(`Activity with id ${id} not found`);
    }
    return activity;
  }
}
