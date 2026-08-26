import { Controller, Get, Param } from '@nestjs/common';
import { GetAllActivitiesUseCase } from '../../use-cases/get-all-activities.use-case';
import { GetActivityByIdUseCase } from '../../use-cases/get-activity-by-id.use-case';
import { Activity } from '../../domain/entities/activity.entity';

@Controller('activities')
export class ActivitiesController {
  constructor(
    private readonly getAllActivitiesUseCase: GetAllActivitiesUseCase,
    private readonly getActivityByIdUseCase: GetActivityByIdUseCase,
  ) {}

  @Get()
  async getAll(): Promise<Activity[]> {
    return this.getAllActivitiesUseCase.execute();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<Activity> {
    return this.getActivityByIdUseCase.execute(id);
  }
}
