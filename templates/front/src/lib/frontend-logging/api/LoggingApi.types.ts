export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

export enum LogSource {
  WEBAPP = 'WEBAPP',
}

export type LogEntry = {
  level: LogLevel,
  message: string,
  date: string,
  source: LogSource,
  instanceId: string,
  url?: string,
};
