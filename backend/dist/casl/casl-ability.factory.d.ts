import { InferSubjects, PureAbility } from '@casl/ability';
import { Tour } from '../tours/tour.entity';
export type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete';
export type Subjects = InferSubjects<typeof Tour> | 'all';
export type AppAbility = PureAbility<[Actions, Subjects]>;
export declare class AbilityFactory {
    defineAbility(roles: string[]): AppAbility;
}
