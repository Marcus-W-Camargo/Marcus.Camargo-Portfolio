import { CANONICAL_HOSTNAME, resolvePortfolioRoute } from "../src/seo";

const LEGACY_HOSTNAME = "marcuscamargo-portfolio.mcpt.workers.dev";

const attributeHandler = (attribute, value) => ({
  element(element) {
    element.setAttribute(attribute, value);
  },
});

const titleHandler = (value) => ({
  element(element) {
    element.setInnerContent(value);
  },
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === LEGACY_HOSTNAME) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOSTNAME;
      url.port = "";

      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("text/html")) {
      return response;
    }

    const { seo } = resolvePortfolioRoute(url.pathname);

    return new HTMLRewriter()
      .on("title", titleHandler(seo.title))
      .on('meta[name="description"]', attributeHandler("content", seo.description))
      .on('meta[name="robots"]', attributeHandler("content", seo.robots))
      .on('link[rel="canonical"]', attributeHandler("href", seo.canonicalUrl))
      .on('meta[property="og:title"]', attributeHandler("content", seo.title))
      .on(
        'meta[property="og:description"]',
        attributeHandler("content", seo.description),
      )
      .on('meta[property="og:url"]', attributeHandler("content", seo.canonicalUrl))
      .on('meta[name="twitter:title"]', attributeHandler("content", seo.title))
      .on(
        'meta[name="twitter:description"]',
        attributeHandler("content", seo.description),
      )
      .transform(response);
  },
};
