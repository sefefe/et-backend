import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from '@infrastructure/config/configuration';
import { LoggerModule } from '@infrastructure/logger/logger.module';
import { PrismaModule } from '@infrastructure/database/prisma/prisma.module';
import { UserModule } from '@presentation/modules/user/user.module';
import { CqrsModule } from '@nestjs/cqrs';
import { CoreModule } from '@core/core.module';
import { LoggingInterceptor } from '@presentation/interceptors/logging.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';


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
    CoreModule
    
  ],
  providers: [ConfigService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
