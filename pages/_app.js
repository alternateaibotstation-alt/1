import '../styles/globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import AppLayout from '../components/AppLayout';

function MyApp({ Component, pageProps }) {
  return (
    <ClerkProvider {...pageProps}>
      <AppLayout>
        <Component {...pageProps} />
      </AppLayout>
    </ClerkProvider>
  );
}

export default MyApp;
