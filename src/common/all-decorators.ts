import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';

export const THROTTLE_KEY = 'throttle';
export const SKIP_THROTTLE_KEY = 'skipThrottle';

/**
 * Decorator that sets custom throttle limits for a specific route or controller
 * @param ttl Time to live in seconds
 * @param limit Maximum number of requests within the TTL
 */
export const Throttle = (ttl: number, limit: number) => SetMetadata('throttle', { ttl, limit });

/**
 * Decorator that skips throttling for a specific route or controller
 */
export const SkipThrottle = () => SetMetadata('skipThrottle', true);



export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

export const CurrentUser = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();

  return request.user;
});


