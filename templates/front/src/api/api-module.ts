import installLoggingApiModule from '@lib/frontend-logging/api/logging-api-module.ts';
import { Injector } from 'plume-ts-di';
import ApiHttpClient from './ApiHttpClient';
import SampleApi from './session/SampleApi';

export default function installApiModule(injector: Injector) {
  injector.registerSingleton(ApiHttpClient);
  injector.registerSingleton(SampleApi);
  installLoggingApiModule(injector);
}
