import { Injector } from 'plume-ts-di';
import AdminTheme from './theme/AdminTheme';
import PlumeAdminTheme from '@lib/plume-admin-theme/PlumeAdminTheme';

export default function installComponentsModule(injector: Injector) {
  injector.registerSingleton(AdminTheme, PlumeAdminTheme);
}
