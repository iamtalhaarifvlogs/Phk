import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { JsonLd } from "@/components/layout/JsonLd";
import appCss from "../styles.css?url";

const APP_NAME = "Purple Hearts Karachi Models 03210855593";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Purple Hearts Karachi represents film and fashion models for cinema, campaigns, runway and brand work. Call 03210855593 or WhatsApp +92 321 085 5593.",
      },
      { name: "theme-color", content: "#07050c" },
      { name: "robots", content: "index, follow" },
      {
        name: "keywords",
        content:
          "Purple Hearts Karachi, Karachi models, Karachi film models, fashion models Karachi, talent agency Karachi, 03210855593",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Outfit:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
<script src="https://analytics.ahrefs.com/analytics.js" data-key="b2FtgEZq782vAeh3iojJwA" async></script>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <JsonLd />
        <Scripts />
      </body>
    </html>
  ),
});
