import LoggingApi from '@lib/frontend-logging/api/LoggingApi.ts';
import { Injector } from 'plume-ts-di';

export default function installLoggingApiModule(injector: Injector) {
  injector.registerSingleton(LoggingApi);
}
