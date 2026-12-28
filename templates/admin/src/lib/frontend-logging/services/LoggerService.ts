import LoggingApi from '@lib/frontend-logging/api/LoggingApi.ts';
import { LogEntry } from '@lib/frontend-logging/api/LoggingApi.types.ts';
import BatchedQueueService from '@lib/frontend-logging/services/BatchedQueueService.ts';
import { Observable } from 'micro-observables';
import { HttpError } from 'simple-http-rest-client';
import { Scheduler } from 'simple-job-scheduler';

/**
 Service that manages the aggregation and sending of logs to the backend in batches.
 Accumulates logs in a queue and sends them automatically when the queue reaches BATCH_SIZE,
 periodically every FLUSH_INTERVAL_MS ms, or upon page unload.
 Generates a unique identifier per instance for grouping and rate limiting.
 */
export default class LoggerService extends BatchedQueueService<LogEntry, LogEntry> {
  private static readonly BATCH_SIZE: number = 10;
  private static readonly FLUSH_INTERVAL_MS: number = 5000;

  constructor(
    private readonly loggingApi: LoggingApi,
    scheduler: Scheduler,
  ) {
    super(scheduler, LoggerService.BATCH_SIZE, LoggerService.FLUSH_INTERVAL_MS);
  }

  /**
   Adds a log entry to the send queue.
   Automatically sent if the queue reaches BATCH_SIZE, otherwise on the next periodic flush.
   A warning is displayed if startListeners() has not been called.
   */
  addLog(entry: LogEntry): void {
    this.enqueueEntry(entry);
  }

  /**
   Returns the read-only observable of the log queue.
   */
  getLogQueue(): Observable<LogEntry[]> {
    return this.getQueue();
  }

  protected mapInputToEntry(entry: LogEntry): LogEntry {
    return entry;
  }

  protected sendBatch(entries: LogEntry[]): Promise<unknown> {
    return this.loggingApi.sendLogs(entries).toPromise();
  }

  protected getEndpointUrl(): string {
    return this.loggingApi.getEndpointUrl();
  }

  protected onSendError(error: HttpError): void {
    // Use console.error instead of the logger to prevent an infinite loop:
    // the logger calls LoggerService.addLog(), which must not call the logger
    // eslint-disable-next-line no-console
    console.error('Failed to send logs:', error);
  }

  protected onMissingStartWarning(): void {
    // Use console.warn instead of the logger to prevent an infinite loop:
    // the logger calls LoggerService.addLog(), which must not call the logger
    // eslint-disable-next-line no-console
    console.warn(
      'LoggerService: startListeners() n\'a pas été appelé.'
      + ' Les logs seront accumulés mais ne seront pas envoyés automatiquement.',
    );
  }

  protected onDuplicateStartWarning(): void {
    // Use console.warn instead of the logger to prevent an infinite loop:
    // the logger calls LoggerService.addLog(), which must not call the logger
    // eslint-disable-next-line no-console
    console.warn('LoggerService: startListeners() a déjà été appelé. Ignorant l\'appel supplémentaire.');
  }

  protected getPeriodicJobName(): string {
    return 'LoggerService - Flush logs';
  }
}
