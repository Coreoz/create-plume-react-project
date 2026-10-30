import { LogEntry, LogLevel, LogSource } from '@lib/frontend-logging/api/LoggingApi.types.ts';
import LoggerService from '@lib/frontend-logging/services/LoggerService.ts';
import { getGlobalInstance } from 'plume-ts-di';
import { ApplicationLogger, LoggerLevel } from 'simple-logging-system';

/**
 * Flag to prevent double initialization.
 */
let isInitialized: boolean = false;

/**
 * System loggers to filter out to prevent infinite loops and ELK pollution.
 * These logs are useful locally but should not be sent to the backend.
 */
const SYSTEM_LOGGERS: Set<string> = new Set([
  'Scheduler', // Job scheduling logs (simple-job-scheduler library)
  'Job', // Job execution/cancellation logs (simple-job-scheduler library)
  'LoggerService', // Logging service logs (prevents infinite loops)
  'LoggingApi', // Logging API call logs
  'index', // Application logs
  'App', // Application logs
  'BatchedLoggingInitializer', // System initialization logs
  'HttpPromise', // HTTP library logs
]);

/**
 * Initializes the batched logging system.
 *
 * Registers an appender that intercepts logs from simple-logging-system and sends them to the backend
 * via LoggerService. Automatically detects the source (WEBAPP) and includes contextual metadata
 * (URL, instanceId).
 *
 * Must be called once at startup, after LoggerService has been initialized.
 * Duplicate calls are silently ignored.
 */
export default function initializeBatchedLogging(): void {
  // Prevent double initialization
  if (isInitialized) {
    // Avoid infinite loops
    // eslint-disable-next-line no-console
    console.debug(
      'BatchedLoggingInitializer: initializeBatchedLogging() has already been called.'
      + ' Ignoring additional call.',
    );
    return;
  }

  try {
    const loggerService: LoggerService = getGlobalInstance(LoggerService);

    const logSource: LogSource = LogSource.WEBAPP;

    const instanceId: string = loggerService.getInstanceId();

    // Appender function called by simple-logging-system for each log entry
    const logToBackend = (
      level: LoggerLevel,
      loggerName: string,
      message: string,
      ...args: unknown[]
    ): void => {
      // Filter out system logs
      if (SYSTEM_LOGGERS.has(loggerName)) {
        return;
      }

      // Build the complete message with actionable serialization
      const formattedArgs: string = args
        .map((arg: unknown) => serializeArgument(arg))
        .filter((serialized: string | undefined) => serialized !== undefined && serialized.length > 0)
        .join(' ');
      const fullMessage: string = formattedArgs ? `${message} | args=${formattedArgs}` : message;

      const entry: LogEntry = {
        level: mapLoggerLevelToLogLevel(level),
        message: `[${loggerName}] ${fullMessage}`,
        date: new Date().toISOString(),
        source: logSource,
        instanceId,
        url: typeof globalThis === 'undefined' ? undefined : globalThis.location.href,
      };

      loggerService.addLog(entry);
    };

    // Register the appender with simple-logging-system
    ApplicationLogger.addLoggerFunction(logToBackend);
    isInitialized = true;
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.warn('LoggerService or LoggingApi not available, batching will be disabled', error);
    // Do not mark as initialized on error to allow a retry
  }
}

/**
 * Serializes an argument to avoid [object Object] output and to include error stack traces.
 */
function serializeArgument(value: unknown): string {
  if (value instanceof Error) {
    const stack: string | undefined = value.stack ?? value.message;
    const serializedError: string | null = safeStringify({
      name: value.name,
      message: value.message,
      stack,
    });
    return `error=${serializedError ?? '[unserializable]'}`;
  }

  const serialized: string | null = safeStringify(value);
  if (serialized !== null) {
    return serialized;
  }

  try {
    return String(value);
  } catch {
    return '[unserializable]';
  }
}

/**
 * JSON.stringify with circular reference protection.
 */
function safeStringify(value: unknown): string | null {
  const seen: WeakSet<object> = new WeakSet<object>();
  try {
    return JSON.stringify(
      value,
      (_: string, val: unknown) => {
        if (typeof val === 'object' && val !== null) {
          if (seen.has(val)) {
            return '[Circular]';
          }
          seen.add(val);
        }
        return val;
      },
    );
  } catch {
    return null;
  }
}

/**
 * Converts LoggerLevel (lowercase) to LogLevel (uppercase) for the backend.
 */
function mapLoggerLevelToLogLevel(level: LoggerLevel): LogLevel {
  // simple-logging-system uses lowercase ('error', 'warn', 'info', 'debug')
  // Our backend expects uppercase ('ERROR', 'WARN', 'INFO', 'DEBUG')
  return level.toUpperCase() as LogLevel;
}
