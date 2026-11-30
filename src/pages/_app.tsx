import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Layout from "@/components/Layout";
import { I18nProvider } from "@/i18n";
import { ThemeProvider } from "@/theme";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <I18nProvider>
      <ThemeProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </I18nProvider>
  );
}
