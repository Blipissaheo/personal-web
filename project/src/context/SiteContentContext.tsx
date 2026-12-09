import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_CONTENT, normalizeSiteContent, type SiteContent } from '@/content/siteContent';
import { supabase } from '@/lib/supabase';

interface SiteContentContextValue {
  content: SiteContent;
  loading: boolean;
  refresh: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    const { data, error } = await supabase
      .from('site_content')
      .select('published_content')
      .eq('slug', 'portfolio')
      .maybeSingle();

    if (!error && data?.published_content) setContent(normalizeSiteContent(data.published_content));
    setLoading(false);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo(() => ({ content, loading, refresh }), [content, loading]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): SiteContentContextValue {
  const context = useContext(SiteContentContext);
  if (!context) throw new Error('useSiteContent must be used inside SiteContentProvider');
  return context;
}
