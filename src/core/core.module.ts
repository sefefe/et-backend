import { Module } from '@nestjs/common';
import { UserAuthorizationService } from './services/user-authorization.service';
import { LoggerModule } from '@infrastructure/logger/logger.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '@infrastructure/database/prisma/prisma.module';

/**
 * Core Domain Module
 * Contains all domain services and DDD infrastructure
 */
@Module({
  imports: [LoggerModule, ConfigModule, PrismaModule],
  providers: [UserAuthorizationService],
  exports: [UserAuthorizationService],
})
export class CoreModule {}
