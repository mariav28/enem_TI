import { Injectable } from '@nestjs/common';
import { Activity } from '../../domain/entities/activity.entity';
import { IActivityRepository } from '../../domain/repositories/activity.repository.interface';

@Injectable()
export class ActivityInMemoryRepository implements IActivityRepository {
  private activities: Activity[] = [
    new Activity(
      'rafting',
      'Rafting',
      'Desça as corredeiras mais desafiadoras da região com nossa equipe de especialistas. Uma experiência em equipe cheia de adrenalina pura.',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDf_86uX0BSu_3AXXgg5ewlwNA7YgFS3MkHzAw5WbU-ehalcad2lHZyNTrfAloh-XPPz8Ew26AsdELiAhyheIiNZwKW3cB4Ohd_W2UJ0R0OeOh49BzBuCoBzOmRIcgZ6Paiiof2KDDgeMmO016iNEK7spHH-mALld9ewTBRyQ8dbKPYb9qnC02B72pQKf0NHXtqr8PCo64m0iLnzDS3o_AfJAC--HAKef6RBAabnjNkEkJXR1ViMCO7MQ',
      'Action shot of a group of people white water rafting',
      'Hard',
      '🛶',
    ),
    new Activity(
      'escalada',
      'Escalada',
      'Supere seus limites em paredões de rocha natural. Rotas para iniciantes e avançados, sempre com o melhor equipamento e instrutores focados em segurança.',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDY3aPLpiJP5hwNuIr8CjvhoGd5v0B34fVeyAynqu7o4ooRfvm9m6LwdAL7VHcwa1Gij_Ten0GVbcSCf29wYfIE8UG7cLJC49iJu9IXVvvS3dvrGi1a6O8kFo_vn-Yjz9jlGTUgfIy-NL46oEZO_2D8LO8FJr3hot9t0Ntp2lPSdH1VFzW2tSSivpPiq4PZYAJePfM2__FbSZJMV5XYOVM_U_tw8A3PzDKD-nEPcE8WaEvz4ljb1LdwKg',
      'Rock climber scaling a vertical stone face',
      'Hard',
      '🧗',
    ),
    new Activity(
      'trilhas-e-montanhismo',
      'Trilhas',
      'Explore a flora e fauna local em caminhadas imersivas. Roteiros guiados que levam a cachoeiras escondidas e mirantes com vistas espetaculares.',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCf67V71a1CiMPj2jTSnwIHABAb-tlf3-AdpRm9k1J09L_dXmePuD6hXC2cD9WIpT2rzvcvQm_FKNzDS9bRrgtKAvKCB_T5YunOXRiU5KZmtFt2WwUpiddVq4VKEG5DWsPBvzIqz4qg3Amuwc_swldBLoxjTG5F6XZK1NoztfamNTn0HVBp2HvS_NJ2b5SPB1SqvYH5d_KaGIHb1DHuMdx5uJ5g99OaC2yUGaakdB8Qc0F8QiN-bAdg5A',
      'Two hikers walking along a scenic dirt trail',
      'Moderate',
      '🥾',
    ),
    new Activity(
      'montanhismo',
      'Montanhismo',
      'Expedições para alcançar os picos mais altos. Uma jornada de superação física e mental, recompensada com panoramas inesquecíveis acima das nuvens.',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIsw3SMSIMJpw9hM4oOalwrIn8QV3iiJ9m1gwQMSdsxkGG0I3jgeKywXGxELEMVmY25QwGMb-GrUfhcepCRLeZGKJhYLdo8Ri7EKFwSsX6PBoMUJGryNPeJNv1y84VYHVCLjTGNHJhUEL7_A3ooez5tPHi6rnYsVwUbwJWwX_GYRzVx3jOOCVLRKRceLh2UzWHFzcbM_iKzyQfT5ON1ZMIxzU6e9y2X6A5-ZGKeWt2zhQww9-tM3hFlg',
      'Mountaineer standing on a high rocky summit',
      'Hard',
      '🏔️',
    )
  ];

  async findAll(): Promise<Activity[]> {
    return this.activities;
  }

  async findById(id: string): Promise<Activity | null> {
    return this.activities.find((a) => a.id === id) || null;
  }
}
