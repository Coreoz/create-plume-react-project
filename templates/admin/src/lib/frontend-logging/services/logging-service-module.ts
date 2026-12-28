import LoggerService from '@lib/frontend-logging/services/LoggerService.ts';
import { Injector } from 'plume-ts-di';

export default function installLoggingServiceModule(injector: Injector) {
  injector.registerSingleton(LoggerService);
}
