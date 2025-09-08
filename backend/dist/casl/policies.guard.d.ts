import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AbilityFactory } from './casl-ability.factory';
export declare class PoliciesGuard implements CanActivate {
    private reflector;
    private abilityFactory;
    constructor(reflector: Reflector, abilityFactory: AbilityFactory);
    canActivate(context: ExecutionContext): boolean;
}
