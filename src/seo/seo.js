// Single source of truth for route metadata. The same registry drives runtime
// head tags (RouteSeo), the prerendered HTML written at build time, the
// sitemap, and the SEO regression tests in scripts/seo/.
import registry from "./routes.json";
import { APP_STORE_URL, PLAY_STORE_URL, STORE_APP_NAME } from "../utils/studioLinks";

export const SITE_URL = registry.siteUrl;
export const ROBOTS_INDEX =
  "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
export const ROBOTS_NOINDEX = "noindex, follow";

export const routes = registry.routes;

// Static page outside the React router: link to it with <a href>, not <Link>.
export const CHANGELOG_PATH = "/docs/changelogs/";

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return `${pathname.replace(/\/+$/, "")}/`;
}

export function getRoute(pathname) {
  const normalized = normalizePath(pathname);
  return routes.find((route) => route.path === normalized) || null;
}

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: registry.siteName,
  url: `${SITE_URL}/`,
  logo: absoluteUrl(registry.organization.logo),
  sameAs: registry.organization.sameAs,
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: registry.siteName,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const webPageTypes = {
  collection: "CollectionPage",
  about: "AboutPage",
  contact: "ContactPage",
};

const DOWNLOAD_PATH = "/download/";

const freeOffer = { "@type": "Offer", price: "0", priceCurrency: "USD" };

// The phone apps as listed in the stores, so search engines can tie the store
// name "AI App Builder – FlutterPilot" to this site and its publisher.
function storeApps() {
  const shared = {
    "@type": "MobileApplication",
    name: STORE_APP_NAME,
    alternateName: "FlutterPilot Studio",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Flutter app builder",
    offers: freeOffer,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  return [
    { ...shared, "@id": `${absoluteUrl(DOWNLOAD_PATH)}#android-app`, operatingSystem: "Android", installUrl: PLAY_STORE_URL, sameAs: PLAY_STORE_URL },
    { ...shared, "@id": `${absoluteUrl(DOWNLOAD_PATH)}#ios-app`, operatingSystem: "iOS, iPadOS", installUrl: APP_STORE_URL, sameAs: APP_STORE_URL },
  ];
}

// Home › [parent] › page. Documentation articles name /docs/ as their parent.
function breadcrumbs(route, canonical) {
  const parent = route.parent && getRoute(route.parent);
  const trail = [
    { name: "Home", item: `${SITE_URL}/` },
    ...(parent ? [{ name: parent.breadcrumb, item: absoluteUrl(parent.path) }] : []),
    { name: route.breadcrumb, item: canonical },
  ];
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, ...crumb })),
  };
}

export function buildStructuredData(route) {
  const canonical = absoluteUrl(route.path);

  if (route.schema === "home") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        website,
        {
          "@type": "SoftwareApplication",
          name: registry.siteName,
          alternateName: STORE_APP_NAME,
          applicationCategory: "DeveloperApplication",
          applicationSubCategory: "Flutter app builder",
          operatingSystem: "Web, Android, iOS, macOS, Windows",
          url: `${SITE_URL}/`,
          description:
            "FlutterPilot is an AI-assisted visual builder for Flutter apps. Describe an app to generate an editable starter project, refine it with real Flutter widgets, actions, and data connections, then export the Flutter source, build an Android APK, or publish a web app.",
          // Matches the homepage "What it costs" section: no subscription;
          // credits are optional purchases.
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            description:
              "No subscription. The editor and Flutter source export don't use credits; AI generation and cloud builds use pay-as-you-go credits.",
          },
          screenshot: absoluteUrl(registry.defaultImage.url),
          downloadUrl: absoluteUrl(DOWNLOAD_PATH),
          author: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    };
  }

  const graph = [
    organization,
    website,
    {
      "@type": webPageTypes[route.schema] || "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: route.title,
      description: route.description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      ...(route.breadcrumb ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {}),
      ...(route.lastmod ? { dateModified: route.lastmod } : {}),
    },
  ];
  if (route.breadcrumb) graph.push(breadcrumbs(route, canonical));
  if (route.schema === "download") graph.push(...storeApps());

  return { "@context": "https://schema.org", "@graph": graph };
}

// Everything RouteSeo writes into <head>. Unknown routes get noindex and no
// canonical, so a 404 never points search engines at a URL that doesn't exist.
export function buildHead(pathname) {
  const route = getRoute(pathname);
  const image = (route && route.image) || registry.defaultImage;

  if (!route) {
    return {
      title: registry.notFound.title,
      description: registry.notFound.description,
      robots: ROBOTS_NOINDEX,
      canonical: null,
      image,
      ogType: "website",
      structuredData: null,
    };
  }

  return {
    title: route.title,
    description: route.description,
    robots: route.indexable ? ROBOTS_INDEX : ROBOTS_NOINDEX,
    canonical: absoluteUrl(route.path),
    image,
    ogType: "website",
    structuredData: buildStructuredData(route),
  };
}
