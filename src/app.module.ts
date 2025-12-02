import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from '@infrastructure/config/configuration';
import { LoggerModule } from '@infrastructure/logger/logger.module';
import { PrismaModule } from '@infrastructure/database/prisma/prisma.module';
import { UserModule } from '@presentation/modules/user/user.module';
import { CqrsModule } from '@nestjs/cqrs';
import { CoreModule } from '@core/core.module';
import { LoggingInterceptor } from '@presentation/interceptors/logging.interceptor';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { TransformInterceptor } from '@presentation/interceptors/transform.interceptor';
import { AllExceptionsFilter } from '@presentation/filters/all-exceptions.filter';
import { DomainExceptionsFilter } from '@presentation/filters/domain-exceptions.filter';
import { JwtAuthGuard } from '@presentation/guards/jwt-auth.guard';
import { AuthModule } from '@presentation/modules/auth/auth.module';
import { ThrottlerModule } from '@infrastructure/throttler/throttler.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      load: [configuration],
      isGlobal: true,
    }),
    LoggerModule,
    PrismaModule,
    UserModule,
    CqrsModule,
    CoreModule,
    ThrottlerModule,
    AuthModule
   
    
  ],
  providers: [
    // Global interceptors
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },

    // Global filters
    {
      provide: APP_FILTER,
      useClass: DomainExceptionsFilter,
    },
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },

    // Global guards
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
