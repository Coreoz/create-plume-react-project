import LoggerService from '@lib/frontend-logging/services/LoggerService.ts';
import { getGlobalInstance } from 'plume-ts-di';
import { useEffect } from 'react';

/**
 * Hook React that manages the lifecycle of the LoggerService.
 * Starts the listeners on component mount and stops them on component unmount.
 * Compatible with React Strict Mode (double mount/unmount in development).
 */
export default function useLoggerService(): void {
  useEffect(() => {
    const loggerService: LoggerService = getGlobalInstance(LoggerService);
    loggerService.startListeners();

    return () => {
      loggerService.stopListeners();
    };
  }, []);
}
