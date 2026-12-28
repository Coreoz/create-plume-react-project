import ApiHttpClient from '@api/ApiHttpClient';
import { HttpMethod } from 'simple-http-request-builder';
import { HttpPromise } from 'simple-http-rest-client';

/**
 * Abstract class handling batch sending to an endpoint.
 *
 * Subclasses provide the base URL and call {@link sendBatch} with their payload.
 */
export default abstract class BaseBatchLoggingApi<T> {
  constructor(
    private readonly httpClient: ApiHttpClient,
    private readonly baseUrl: string,
  ) {
  }

  /**
   * Sends data to the configured endpoint.
   */
  protected sendBatch(payload: T[]): HttpPromise<void> {
    return this.httpClient
      .restRequest<void>(HttpMethod.POST, this.baseUrl)
      .jsonBody(payload)
      .execute();
  }

  /**
   * Returns the full endpoint URL (useful for synchronous dispatch on page unload).
   */
  public getEndpointUrl(): string {
    return this.httpClient.restRequest<void>(HttpMethod.GET, this.baseUrl).buildUrl();
  }
}
