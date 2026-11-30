import { Html, Head, Main, NextScript } from "next/document";

// Aplica o tema antes da hidratação para evitar flash e divergência de classes.
const themeInitScript = `(function(){try{var m=localStorage.getItem('mmj.theme.mode');var dark=m==='dark'||((m==='system'||!m)&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);document.documentElement.style.colorScheme=dark?'dark':'light';}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="pt-BR" suppressHydrationWarning>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-pVn8DdMgnbWiwxupCSvJzpuG1HsRvNcrediOYM/qfNwCuWHa3gwPrmT2ymlk/wEYBLETymFcpnSUsctNk6m7g=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </Head>
      <body className="antialiased font-sans bg-app text-primary">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
