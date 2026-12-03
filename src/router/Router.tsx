import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/guides'
  | '/process'
  | '/tech-stack'
  | '/founder'
  | '/pricing'
  | '/contact'
  | '/privacy-policy'
  | '/terms';

interface RouterContextType {
  currentPath: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  isActive: (path: string) => boolean;
}

const RouterContext = createContext<RouterContextType | null>(null);

function getPathFromLocation(): string {
  if (typeof window === 'undefined') return '/';

  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const hashPath = hash.slice(1).split('?')[0].split('#')[0];
    return normalizePath(hashPath);
  }

  const pathname = window.location.pathname || '/';
  return normalizePath(pathname);
}

function normalizePath(path: string): string {
  if (!path || path === '') return '/';
  const withoutQuery = path.split('?')[0].split('#')[0];
  const clean = withoutQuery.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export const Router: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => getPathFromLocation());

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = getPathFromLocation();
      setCurrentPath(nextPath);
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const targetPath = normalizePath(to);

      if (targetPath === currentPath) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      try {
        if (options?.replace) {
          window.history.replaceState({}, '', to);
        } else {
          window.history.pushState({}, '', to);
        }
      } catch {
        window.location.hash = `#${targetPath}`;
      }

      setCurrentPath(targetPath);
      window.scrollTo(0, 0);
    },
    [currentPath]
  );

  const isActive = useCallback(
    (path: string) => {
      const normalized = normalizePath(path);
      if (normalized === '/') return currentPath === '/';
      return currentPath === normalized || currentPath.startsWith(`${normalized}/`);
    },
    [currentPath]
  );

  return (
    <RouterContext.Provider value={{ currentPath, navigate, isActive }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextType {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a <Router> provider');
  }
  return context;
}

export function useNavigate() {
  const { navigate } = useRouter();
  return navigate;
}

export function useLocation() {
  const { currentPath } = useRouter();
  return { pathname: currentPath };
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
  activeClassName?: string;
  children: React.ReactNode;
}

export const Link: React.FC<LinkProps> = ({
  to,
  replace = false,
  className = '',
  activeClassName = '',
  children,
  onClick,
  ...rest
}) => {
  const { isActive, navigate } = useRouter();
  const isCurrent = isActive(to);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    onClick?.(e);
    navigate(to, { replace });
  };

  const combinedClass = [className, isCurrent ? activeClassName : '']
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={to}
      onClick={handleClick}
      className={combinedClass}
      aria-current={isCurrent ? 'page' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
};
