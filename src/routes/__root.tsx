import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "MindXOne";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover",
      },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Steer one star, catch planets, and let time in orbit grow life into ships that defend and attack.",
      },
      { name: "theme-color", content: "#07080c" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,560;0,9..144,650;1,9..144,460;1,9..144,560&family=Outfit:wght@400;500;600&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <audio
          id="astra-signature"
          src="/music/signature.mp3?v=full"
          autoPlay
          loop
          playsInline
          preload="auto"
          suppressHydrationWarning
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var a=document.getElementById('astra-signature');if(!a||a.dataset.boot)return;a.dataset.boot='1';a.volume=0.18;function go(){if(a.dataset.once||document.hidden)return;var p=a.play();if(p&&p.then)p.then(function(){a.dataset.once='1';}).catch(function(){});}go();a.addEventListener('canplay',go);document.addEventListener('pointerdown',go,true);document.addEventListener('touchstart',go,true);document.addEventListener('click',go,true);document.addEventListener('visibilitychange',function(){if(document.hidden){a.pause();document.querySelectorAll('audio').forEach(function(el){el.pause();});}else if(!a.dataset.engine)go();});window.addEventListener('pagehide',function(){a.pause();});})();",
          }}
        />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
