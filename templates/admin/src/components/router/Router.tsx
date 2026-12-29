import BaseLayout from '@components/layout/page/base/BaseLayout';
import Login from '@components/pages/login/Login.tsx';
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
