import { Module } from '@nestjs/common';
import { ActivitiesController } from './presentation/controllers/activities.controller';
import { GetAllActivitiesUseCase } from './use-cases/get-all-activities.use-case';
import { GetActivityByIdUseCase } from './use-cases/get-activity-by-id.use-case';
import { ActivityInMemoryRepository } from './infrastructure/repositories/activity.in-memory.repository';

@Module({
  controllers: [ActivitiesController],
  providers: [
    {
      provide: 'IActivityRepository',
      useClass: ActivityInMemoryRepository,
    },
    GetAllActivitiesUseCase,
    GetActivityByIdUseCase,
  ],
})
export class ActivitiesModule {}
