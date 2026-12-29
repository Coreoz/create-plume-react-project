import Login from '@components/features/login/Login';
import BaseLayout from '@components/layout/page/base/BaseLayout';
import AuthenticatedRouter from './AuthenticatedRouter.tsx';
import { LOGIN, UseRoute, useRoute } from './RouterDefinition';

export default function Router() {
  const route: UseRoute = useRoute();

  if (route.name === LOGIN) {
    return <Login />;
  }

  return (
    <BaseLayout>
      <AuthenticatedRouter />
    </BaseLayout>
  );
}
