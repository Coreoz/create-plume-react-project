import { Observable, observable, WritableObservable } from 'micro-observables';
import { HttpError } from 'simple-http-rest-client';
import { Job, Scheduler } from 'simple-job-scheduler';

/**
 * Generic base class to manage a queue with batch dispatching.
 * - Accumulates entries, triggers a flush when size or interval threshold is reached
 * - Synchronous dispatch via sendBeacon on page unload
 * - Provides the shared instanceId for batching services
 */
export default abstract class BatchedQueueService<TInput, TEntry> {
  private readonly batchSize: number;
  private readonly flushIntervalMs: number;
  private readonly queue: WritableObservable<TEntry[]>;
  private readonly instanceId: string;
  private flushJob: Job | null = null;
  private isFlushing: boolean = false;
  private pageHideHandler: (() => void) | null = null;
  private visibilityChangeHandler: (() => void) | null = null;
  private beforeUnloadHandler: (() => void) | null = null;
  private listenersStarted: boolean = false;

  protected constructor(
    private readonly scheduler: Scheduler,
    batchSize: number,
    flushIntervalMs: number,
  ) {
    this.batchSize = batchSize;
    this.flushIntervalMs = flushIntervalMs;
    this.queue = observable<TEntry[]>([]);
    this.instanceId = BatchedQueueService.generateInstanceId();
  }

  getInstanceId(): string {
    return this.instanceId;
  }

  protected getQueue(): Observable<TEntry[]> {
    return this.queue.readOnly();
  }

  /**
   * Enqueues an entry while warning if listeners have not been started.
   */
  protected enqueueEntry(entry: TInput): void {
    if (!this.listenersStarted) {
      this.onMissingStartWarning();
    }

    const mappedEntry: TEntry = this.mapInputToEntry(entry);
    const currentQueue: TEntry[] = this.queue.get();
    const newQueue: TEntry[] = [...currentQueue, mappedEntry];
    this.queue.set(newQueue);

    if (newQueue.length >= this.batchSize) {
      this.flush();
    }
  }

  /**
   * Asynchronous dispatch of accumulated entries.
   */
  flush(): void {
    if (this.isFlushing) {
      return;
    }

    const currentQueue: TEntry[] = this.queue.get();
    if (currentQueue.length === 0) {
      return;
    }

    this.queue.set([]);
    this.isFlushing = true;

    this.sendBatch(currentQueue)
      .catch((error: HttpError) => {
        const newIncomingEntries: TEntry[] = this.queue.get();
        const mergedQueue: TEntry[] = [...currentQueue, ...newIncomingEntries];
        const limitedQueue: TEntry[] = mergedQueue.length > this.getQueueLimit()
          ? mergedQueue.slice(-this.getQueueLimit())
          : mergedQueue;
        this.queue.set(limitedQueue);
        this.onSendError(error);
      })
      .finally(() => {
        this.isFlushing = false;
      });
  }

  startListeners(): void {
    if (this.listenersStarted) {
      this.onDuplicateStartWarning();
      return;
    }

    this.startPeriodicFlush();
    this.setupUnloadHandler();
    this.listenersStarted = true;
  }

  stopListeners(): void {
    if (this.flushJob) {
      this.flushJob.cancel();
      this.flushJob = null;
    }

    if (typeof globalThis !== 'undefined') {
      if (this.pageHideHandler) {
        globalThis.removeEventListener('pagehide', this.pageHideHandler);
        this.pageHideHandler = null;
      }
      if (this.visibilityChangeHandler) {
        document.removeEventListener('visibilitychange', this.visibilityChangeHandler);
        this.visibilityChangeHandler = null;
      }
      if (this.beforeUnloadHandler) {
        globalThis.removeEventListener('beforeunload', this.beforeUnloadHandler);
        this.beforeUnloadHandler = null;
      }
    }

    this.listenersStarted = false;
  }

  destroy(): void {
    this.stopListeners();
    this.flush();
  }

  protected abstract mapInputToEntry(entry: TInput): TEntry;

  protected abstract sendBatch(entries: TEntry[]): Promise<unknown>;

  protected abstract getEndpointUrl(): string;

  protected abstract onSendError(error: HttpError): void;

  protected onMissingStartWarning(): void {
    // Optional implementation in subclasses
  }

  protected onDuplicateStartWarning(): void {
    // Optional implementation in subclasses
  }

  protected getPeriodicJobName(): string {
    return 'BatchedQueueService - Flush queue';
  }

  protected getQueueLimit(): number {
    return 100;
  }

  private startPeriodicFlush(): void {
    this.flushJob = this.scheduler.schedule(
      this.getPeriodicJobName(),
      () => {
        const currentQueue: TEntry[] = this.queue.get();
        if (currentQueue.length > 0) {
          this.flush();
        }
      },
      this.flushIntervalMs,
    );
  }

  private setupUnloadHandler(): void {
    if (typeof globalThis === 'undefined') {
      return;
    }

    this.pageHideHandler = () => {
      this.flushSync();
    };
    this.visibilityChangeHandler = () => {
      if (document.visibilityState === 'hidden') {
        this.flushSync();
      }
    };
    this.beforeUnloadHandler = () => {
      this.flushSync(this.queue.get());
    };

    globalThis.addEventListener('pagehide', this.pageHideHandler);
    document.addEventListener('visibilitychange', this.visibilityChangeHandler);
    globalThis.addEventListener('beforeunload', this.beforeUnloadHandler);
  }

  private flushSync(queue: TEntry[] = []): void {
    const currentQueue: TEntry[] = queue.length > 0 ? queue : this.queue.get();
    if (currentQueue.length === 0 || typeof navigator === 'undefined' || !navigator.sendBeacon) {
      return;
    }

    const url: string = this.getEndpointUrl();
    const blob: Blob = new Blob([JSON.stringify(currentQueue)], { type: 'application/json' });
    navigator.sendBeacon(url, blob);
    this.queue.set([]);
  }

  private static generateInstanceId(): string {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const bytes: Uint8Array = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      return Array
        .from(bytes, (byte: number) => byte.toString(16).padStart(2, '0'))
        .join('');
    }
    return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
  }
}
