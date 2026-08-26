import { Activity } from '../entities/activity.entity';

export interface IActivityRepository {
  findAll(): Promise<Activity[]>;
  findById(id: string): Promise<Activity | null>;
}
