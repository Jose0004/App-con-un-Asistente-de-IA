import { AppAbility } from './casl-ability.factory';
export interface PolicyHandler {
    (ability: AppAbility): boolean;
}
export declare const CHECK_POLICIES_KEY = "check_policy";
export declare const CheckPolicies: (...handlers: PolicyHandler[]) => import("@nestjs/common").CustomDecorator<string>;
