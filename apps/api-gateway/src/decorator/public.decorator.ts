import { SetMetadata } from '@nestjs/common';
// Key used to mark a route as public
export const IS_PUBLIC_KEY = 'isPublic';
// Decorator to use on routes that should skip JWT validation
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);