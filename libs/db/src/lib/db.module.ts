import { Module, DynamicModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import dbConfig from './db.config';

@Module({})
export class DbModule {
  static forService(schema: string): DynamicModule {
    return {
      module: DbModule,
      imports: [
        ConfigModule.forRoot({ isGlobal: true, load: [dbConfig] }),
        TypeOrmModule.forRootAsync({
          inject: [ConfigService],
          useFactory: (config: ConfigService) => ({
            type: 'postgres',
            host: config.get('database.host'),
            port: config.get('database.port'),
            username: config.get('database.user'),
            password: config.get('database.pass'),
            database: config.get('database.name'),
            schema,
            autoLoadEntities: true,
            synchronize: false, // use migrations instead
            entities: [__dirname + '/../../libs/entity/**/*.entity{.ts,.js}'],
            logging: true, 
          }),
        }),
      ],
    };
  }
}
