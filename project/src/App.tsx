import { useEffect, useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { SiteContentProvider } from '@/context/SiteContentContext';
import { Portfolio } from '@/components/layout/Portfolio';
import { AdminApp } from '@/admin/AdminApp';

type Route = 'site' | 'admin';

function readRoute(): Route {
  return window.location.hash === '#/admin' ? 'admin' : 'site';
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (route === 'admin') {
    return (
      <SiteContentProvider>
        <AdminApp />
      </SiteContentProvider>
    );
  }

  return (
    <ThemeProvider>
      <SiteContentProvider>
        <Portfolio />
      </SiteContentProvider>
    </ThemeProvider>
  );
}

export default App;
