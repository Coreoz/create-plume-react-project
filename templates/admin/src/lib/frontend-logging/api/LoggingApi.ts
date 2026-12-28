import ApiHttpClient from '@api/ApiHttpClient';
import BaseBatchLoggingApi from '@lib/frontend-logging/api/BaseBatchLoggingApi.ts';
import { LogEntry } from '@lib/frontend-logging/api/LoggingApi.types.ts';
import { HttpPromise } from 'simple-http-rest-client';

/**
 * API to send logs to the backend in batches.
 */
export default class LoggingApi extends BaseBatchLoggingApi<LogEntry> {
  private static readonly BASE_PATH: string = '/logging';

  constructor(httpClient: ApiHttpClient) {
    super(httpClient, LoggingApi.BASE_PATH);
  }

  /**
   * Sends a batch of logs to the backend.
   */
  sendLogs(logs: LogEntry[]): HttpPromise<void> {
    return this.sendBatch(logs);
  }
}
