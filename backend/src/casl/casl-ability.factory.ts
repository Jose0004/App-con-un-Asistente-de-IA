import { Injectable } from '@nestjs/common';
import { AbilityBuilder, AbilityClass, ExtractSubjectType, InferSubjects, PureAbility } from '@casl/ability';
import { Tour } from '../tours/tour.entity';

export type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete';
export type Subjects = InferSubjects<typeof Tour> | 'all';
export type AppAbility = PureAbility<[Actions, Subjects]>;

@Injectable()
export class AbilityFactory {
  defineAbility(roles: string[]): AppAbility {
    const { can, build } = new AbilityBuilder<AppAbility>(PureAbility as AbilityClass<AppAbility>);

    if (roles.includes('admin')) {
      can('manage', 'all');
    }
    if (roles.includes('editor')) {
      can('create', Tour);
      can('read', Tour);
      can('update', Tour);
      // Note: 'delete' reserved for admin
    }

    return build({
      detectSubjectType: (item) => item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}