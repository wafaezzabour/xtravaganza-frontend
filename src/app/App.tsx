import { useEffect, Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import logoImg from '../assets/logo.png';

// Configuration de l'API
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/* ─── Meta tag injection (no external lib needed) ─── */
function MetaTags() {
  useEffect(() => {
    document.title = 'Xtravaganza — Elemental Festival Quiz';

    const setMeta = (attrs: Record<string, string>, content: string) => {
      const selector = Object.entries(attrs)
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('');
      let el = document.querySelector<HTMLMetaElement>(`meta${selector}`);
      if (!el) {
        el = document.createElement('meta');
        Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const siteUrl = window.location.origin;
    const desc =
      'Discover your dominant element — Fire, Water, Air, or Earth — and get your personalised festival dress code.';

    setMeta({ name: 'description' }, desc + ' Take the Xtravaganza Immersive Music Festival quiz now!');
    setMeta({ property: 'og:type' }, 'website');
    setMeta({ property: 'og:url' }, siteUrl);
    setMeta({ property: 'og:title' }, 'Xtravaganza — Elemental Festival Quiz');
    setMeta({ property: 'og:description' }, desc);
    setMeta({ property: 'og:image' }, logoImg);
    setMeta({ property: 'og:image:width' }, '1200');
    setMeta({ property: 'og:image:height' }, '630');
    setMeta({ property: 'og:site_name' }, 'Xtravaganza Immersive Music Festival');
    setMeta({ name: 'twitter:card' }, 'summary_large_image');
    setMeta({ name: 'twitter:title' }, 'Xtravaganza — Elemental Festival Quiz');
    setMeta({ name: 'twitter:description' }, desc);
    setMeta({ name: 'twitter:image' }, logoImg);
  }, []);

  return null;
}

/* ─── Test de connexion au backend ─── */
function BackendTest() {
  useEffect(() => {
    const testBackend = async () => {
      try {
        console.log('🔍 Test de connexion au backend...');
        const response = await fetch(`${API_URL}/api/ping`);
        const data = await response.json();
        console.log('✅ Backend connecté:', data);
      } catch (error) {
        console.error('❌ Backend non joignable:', error);
      }
    };
    testBackend();
  }, []);

  return null;
}

/* ─── Error Boundary — catches render errors so the iframe stays alive ─── */
interface EBState { hasError: boolean; message: string }

class ErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): EBState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            background: '#0D0014',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 24px',
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            color: '#fff',
          }}
        >
          <div style={{ fontSize: '3rem', marginBottom: 20 }}>✨</div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 12, color: '#F5F0E0' }}>
            Something went wrong
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', marginBottom: 32, maxWidth: 300 }}>
            {this.state.message || 'An unexpected error occurred. Please refresh and try again.'}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              window.location.href = '/';
            }}
            style={{
              background: '#fff',
              color: '#1A1A1A',
              border: 'none',
              borderRadius: 40,
              padding: '14px 32px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: '0.88rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Restart Quiz
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ─── Root App ─── */
export default function App() {
  return (
    <ErrorBoundary>
      <BackendTest />  {/* ← Ajouté pour tester la connexion */}
      <MetaTags />
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}