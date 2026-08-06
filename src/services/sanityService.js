import { client } from '../sanityConfig';
import { PROJECTS, FOOTER_LINKS, NAV_ITEMS } from '../data/siteData';

// GROQ queries for future CMS integration
export const QUERIES = {
  siteSettings: `*[_type == "siteSettings"][0]`,
  articles: `*[_type == "article"] | order(date desc) {
    "id": _id,
    "t": title,
    "c": category,
    "d": date,
    "r": readTime,
    excerpt,
    "photo": image.asset->url,
    featured
  }`,
  products: `*[_type == "product"] {
    name,
    "id": id.current,
    category->{ "name": title, "code": id.current },
    shortDescription,
    "photo": image.asset->url,
    features,
    uses,
    specifications
  }`,
  projects: `*[_type == "project"] {
    "id": _id,
    "name": title,
    client,
    scope,
    "dur": duration,
    "photo": image.asset->url,
    "type": category
  }`,
  heroSlides: `*[_type == "heroSlide"] | order(order asc) {
    "photo": image.asset->url,
    captionNum,
    captionText
  }`
};

/**
 * Service to fetch data from Sanity CMS with automatic fallback to local siteData.js
 */
export const sanityService = {
  async getHeroSlides() {
    try {
      const data = await client.fetch(QUERIES.heroSlides);
      if (data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Sanity fetch failed for heroSlides, falling back to local data.", e);
    }
    return null;
  },

  async getSiteSettings() {
    try {
      const data = await client.fetch(QUERIES.siteSettings);
      if (data) {
        return {
          phone: data.phoneNumber,
          email: data.email,
          address: data.address,
          addressDetail: data.openingHours || '',
          whatsapp: data.socialLinks?.whatsapp || '',
        };
      }
    } catch (e) {
      console.warn("Sanity fetch failed for siteSettings, falling back to local data.", e);
    }
    // Fallback to empty/default settings if not configured
    return null;
  },

  async getProducts() {
    try {
      const data = await client.fetch(QUERIES.products);
      if (data && data.length > 0) {
        return data.map(p => ({
          id: p.id,
          name: p.name,
          height: p.specifications?.find(s => s.name === 'גובה')?.value || '',
          material: p.specifications?.find(s => s.name === 'חומר')?.value || '',
          weight: p.specifications?.find(s => s.name === 'משקל')?.value || '',
          photo: p.photo || '',
          desc: p.shortDescription || '',
          features: p.features || [],
          specs: p.specifications?.map(s => [s.name, s.value]) || []
        }));
      }
    } catch (e) {
      console.warn("Sanity fetch failed for products, falling back to local data.", e);
    }
    return null;
  },

  async getProjects() {
    try {
      const data = await client.fetch(QUERIES.projects);
      if (data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Sanity fetch failed for projects, falling back to local data.", e);
    }
    return null; // The page component has its own fallback
  },

  async getArticles() {
    try {
      const data = await client.fetch(QUERIES.articles);
      if (data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Sanity fetch failed for articles, falling back to local data.", e);
    }
    return null; // The page component has its own fallback
  }
};
