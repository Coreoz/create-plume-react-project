import LoggerService from '@lib/frontend-logging/services/LoggerService.ts';
import { HttpMethod, HttpRequest } from 'simple-http-request-builder';
import {
  createHttpFetchRequest,
  defaultJsonFetchClient,
  fetchClient,
  HttpPromise,
} from 'simple-http-rest-client';

const apiBaseUrl: string = `${window.location.protocol}//${window.location.host}/api`;

export const HEADER_INSTANCE_ID: string = 'X-Instance-Id';

export default class ApiHttpClient {
  public constructor(private readonly loggerService: LoggerService) {
  }

  rawRequest(method: HttpMethod, path: string): HttpRequest<HttpPromise<Response>> {
    return this.addInstanceIdHeader(
      createHttpFetchRequest<Response>(apiBaseUrl, method, path, fetchClient),
    );
  }

  restRequest<T>(method: HttpMethod, path: string): HttpRequest<HttpPromise<T>> {
    return this.addInstanceIdHeader(
      createHttpFetchRequest<T>(apiBaseUrl, method, path, defaultJsonFetchClient),
    );
  }

  private addInstanceIdHeader<T>(httpRequest: HttpRequest<T>) {
    const instanceId: string = this.loggerService.getInstanceId();
    return httpRequest.headers({ [HEADER_INSTANCE_ID]: instanceId });
  }
}
