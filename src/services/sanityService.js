import { client } from '../sanityConfig';

export const QUERIES = {
  siteSettings: `*[_type == "siteSettings"][0]`,
  articles: `*[_type == "article"] | order(date desc, _createdAt desc) {
    "id": coalesce(id.current, _id),
    "slug": id.current,
    "t": title,
    "c": category,
    "d": date,
    "rawDate": coalesce(date, _createdAt),
    "r": readTime,
    excerpt,
    content,
    "photo": image.asset->url,
    featured
  }`,
  products: `*[_type == "product"] {
    name,
    "id": coalesce(id.current, _id),
    category->{ "name": title, "code": id.current },
    shortDescription,
    "photo": image.asset->url,
    features,
    uses,
    specifications
  }`,
  projects: `*[_type == "project"] | order(_createdAt desc) {
    "id": _id,
    "createdAt": _createdAt,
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
      console.warn('Sanity fetch failed for heroSlides, falling back to local data.', e);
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
      console.warn('Sanity fetch failed for siteSettings, falling back to local data.', e);
    }
    return null;
  },

  async getProducts() {
    try {
      const data = await client.fetch(QUERIES.products);
      if (data && data.length > 0) {
        return data.map(p => ({
          id: p.id,
          name: p.name,
          category: p.category || null,
          height: p.specifications?.find(s => s.name === 'גובה')?.value || '',
          material: p.specifications?.find(s => s.name === 'חומר')?.value || '',
          weight: p.specifications?.find(s => s.name === 'משקל')?.value || '',
          photo: p.photo || '',
          desc: p.shortDescription || '',
          features: p.features || [],
          uses: p.uses || [],
          specs: p.specifications?.map(s => [s.name, s.value]) || [],
        }));
      }
    } catch (e) {
      console.warn('Sanity fetch failed for products, falling back to local data.', e);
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
      console.warn('Sanity fetch failed for projects, falling back to local data.', e);
    }
    return null;
  },

  async getArticles() {
    try {
      const data = await client.fetch(QUERIES.articles);
      if (data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn('Sanity fetch failed for articles, falling back to local data.', e);
    }
    return null;
  },
};
