import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { InvitationCard, Category } from '../../models/invitation.model';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly baseUrl = 'https://aamontron.github.io';

  // Default site-wide values
  private readonly defaults = {
    title: 'Aamontron - Bengali & Indian Invitation Card Catalogue',
    description:
      'Browse traditional and modern Bengali invitation cards for weddings, rice ceremonies, birthdays, and more. View designs with estimated prices and enquire via WhatsApp.',
    ogType: 'website' as const,
    ogImage: '/assets/images/og-default.jpg',
    twitterCard: 'summary_large_image' as const,
  };

  /**
   * Set page-specific SEO meta tags
   */
  setMetaTags(config: SeoConfig): void {
    const fullUrl = `${this.baseUrl}${config.url || ''}`;

    // Title
    this.title.setTitle(config.title);

    // Basic meta
    this.updateTag('name', 'description', config.description);
    this.updateTag('name', 'robots', config.robots || 'index, follow');
    this.updateCanonical(fullUrl);

    // Open Graph
    this.updateTag('property', 'og:type', config.ogType || this.defaults.ogType);
    this.updateTag('property', 'og:title', config.title);
    this.updateTag('property', 'og:description', config.description);
    this.updateTag('property', 'og:url', fullUrl);
    this.updateTag('property', 'og:site_name', 'Aamontron');
    this.updateTag(
      'property',
      'og:image',
      config.ogImage
        ? `${this.baseUrl}${config.ogImage}`
        : `${this.baseUrl}${this.defaults.ogImage}`,
    );
    this.updateTag('property', 'og:image:width', '1200');
    this.updateTag('property', 'og:image:height', '630');

    // Twitter Cards
    this.updateTag('name', 'twitter:card', config.twitterCard || this.defaults.twitterCard);
    this.updateTag('name', 'twitter:title', config.title);
    this.updateTag('name', 'twitter:description', config.description);
    this.updateTag(
      'name',
      'twitter:image',
      config.ogImage
        ? `${this.baseUrl}${config.ogImage}`
        : `${this.baseUrl}${this.defaults.ogImage}`,
    );

    // Additional meta
    if (config.keywords) {
      this.updateTag('name', 'keywords', config.keywords);
    }
  }

  /**
   * Set SEO for Home page
   */
  setHomeMeta(): void {
    this.setMetaTags({
      url: '/',
      title: this.defaults.title,
      description: this.defaults.description,
      ogType: 'website',
      keywords:
        'Bengali invitation cards, wedding cards, rice ceremony cards, birthday invitations, Indian invitation designs, Kolkata invitation cards',
    });
  }

  /**
   * Set SEO for Catalogue page
   */
  setCatalogueMeta(category?: Category, searchTerm?: string): void {
    let title = 'Invitation Card Catalogue - Aamontron';
    let description =
      'Browse our complete collection of Bengali and Indian invitation cards. Filter by occasion: weddings, rice ceremonies, birthdays, housewarming, and more.';

    if (category) {
      title = `${category.name} Invitation Cards - Aamontron Catalogue`;
      description = `Explore ${category.name.toLowerCase()} invitation cards with traditional and modern designs. View prices and enquire via WhatsApp.`;
    } else if (searchTerm) {
      title = `Search Results for "${searchTerm}" - Aamontron Catalogue`;
      description = `Search results for "${searchTerm}" in our invitation card catalogue.`;
    }

    this.setMetaTags({
      url: '/catalogue',
      title,
      description,
      ogType: 'website',
      keywords:
        'invitation card catalogue, Bengali wedding cards, rice ceremony invitations, birthday cards, Indian invitation designs',
    });
  }

  /**
   * Set SEO for Card Detail page with Product structured data
   */
  setCardDetailMeta(card: InvitationCard, categoryName?: string): void {
    const title = `${card.title} (${card.code}) - Aamontron`;
    const description = `${card.description} Price estimate: ${card.priceEstimate}. ${categoryName ? `Category: ${categoryName}.` : ''} Enquire via WhatsApp.`;

    this.setMetaTags({
      url: `/card/${card.id}`,
      title,
      description,
      ogType: 'product',
      ogImage: card.imageUrl,
      twitterCard: 'summary_large_image',
      keywords: `${card.title}, ${card.code}, ${card.tags.join(', ')}, invitation card, ${categoryName || ''}`,
    });

    // Also inject Product JSON-LD
    this.injectProductSchema(card, categoryName);
  }

  /**
   * Set SEO for Enquiry page
   */
  setEnquiryMeta(card: InvitationCard): void {
    const title = `Enquire: ${card.title} (${card.code}) - Aamontron`;
    const description = `Send a WhatsApp enquiry for ${card.title}. Fill in your details and we'll contact you to finalize your order.`;

    this.setMetaTags({
      url: `/enquiry/${card.id}`,
      title,
      description,
      ogType: 'website',
      robots: 'noindex, follow', // Enquiry pages shouldn't be indexed
    });
  }

  /**
   * Inject Product JSON-LD structured data
   */
  private injectProductSchema(card: InvitationCard, categoryName?: string): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: card.title,
      sku: card.code,
      description: card.description,
      brand: {
        '@type': 'Brand',
        name: 'Aamontron',
      },
      category: categoryName || 'Invitation Cards',
      image: `${this.baseUrl}${card.imageUrl}`,
      offers: {
        '@type': 'Offer',
        name: card.title,
        price: this.extractPrice(card.priceEstimate),
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: 'Aamontron',
          url: this.baseUrl,
        },
      },
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'Dimensions',
          value: card.dimensions,
        },
        {
          '@type': 'PropertyValue',
          name: 'Paper Type',
          value: card.paperType,
        },
      ],
    };

    this.injectJsonLd(schema);
  }

  /**
   * Inject Organization + WebSite + LocalBusiness JSON-LD (for home page)
   */
  injectOrganizationSchema(): void {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'Aamontron',
          alternateName: 'আমন্ত্রণ',
          url: this.baseUrl,
          logo: `${this.baseUrl}/assets/images/logo.png`,
          sameAs: ['https://www.facebook.com/riyaann1701', 'https://www.instagram.com/aamontron'],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+91-74885-80857',
            contactType: 'customer service',
            availableLanguage: ['Bengali', 'English', 'Hindi'],
          },
        },
        {
          '@type': 'WebSite',
          name: 'Aamontron',
          alternateName: 'আমন্ত্রণ',
          url: this.baseUrl,
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${this.baseUrl}/catalogue?search={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'LocalBusiness',
          '@id': `${this.baseUrl}#organization`,
          name: 'Aamontron',
          alternateName: 'আমন্ত্রণ',
          description:
            'Bengali and Indian invitation card catalogue for weddings, rice ceremonies, birthdays, and special occasions.',
          url: this.baseUrl,
          telephone: '+91-74885-80857',
          email: 'hello@aamontron.in',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kolkata',
            addressRegion: 'West Bengal',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 22.5726,
            longitude: 88.3639,
          },
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:00',
          },
          priceRange: '₹25 - ₹50 per card',
          currenciesAccepted: 'INR',
          paymentAccepted: 'Cash, UPI, Bank Transfer',
          areaServed: 'India',
        },
      ],
    };

    this.injectJsonLd(schema);
  }

  /**
   * Inject ItemList JSON-LD for catalogue pages
   */
  injectCatalogueSchema(cards: InvitationCard[], categoryName?: string): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: categoryName ? `${categoryName} Invitation Cards` : 'All Invitation Cards',
      description: `Browse ${categoryName || 'all'} invitation card designs from Aamontron.`,
      numberOfItems: cards.length,
      itemListElement: cards.map((card, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: card.title,
          sku: card.code,
          url: `${this.baseUrl}/card/${card.id}`,
          image: `${this.baseUrl}${card.imageUrl}`,
          description: card.description,
          brand: {
            '@type': 'Brand',
            name: 'Aamontron',
          },
          offers: {
            '@type': 'Offer',
            price: this.extractPrice(card.priceEstimate),
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    };

    this.injectJsonLd(schema);
  }

  /**
   * Inject BreadcrumbList JSON-LD
   */
  injectBreadcrumbSchema(items: BreadcrumbItem[]): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url ? `${this.baseUrl}${item.url}` : undefined,
      })),
    };

    this.injectJsonLd(schema);
  }

  /**
   * Inject HowTo JSON-LD for the ordering process
   */
  injectHowToSchema(): void {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Order Invitation Cards from Aamontron',
      description: 'Step-by-step guide to ordering custom invitation cards via WhatsApp.',
      totalTime: 'PT10M',
      supply: [
        {
          '@type': 'HowToSupply',
          name: 'Event details (date, venue, names)',
        },
        {
          '@type': 'HowToSupply',
          name: 'Card design preference (code or category)',
        },
        {
          '@type': 'HowToSupply',
          name: 'Quantity required (minimum 10 pcs)',
        },
      ],
      tool: [
        {
          '@type': 'HowToTool',
          name: 'WhatsApp',
        },
      ],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Choose Your Design',
          text: 'Browse the catalogue and select your preferred card design. Note the card code (e.g., AMN-W01).',
          url: `${this.baseUrl}/catalogue`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Provide Details',
          text: 'Click "Enquire" on the card detail page. Fill in your name, phone number, event date, quantity, and any special requirements.',
          url: `${this.baseUrl}/enquiry/`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Send via WhatsApp',
          text: 'Submit the form. A WhatsApp message will be automatically created with all your details pre-filled.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Confirm Order',
          text: 'Our team will contact you on WhatsApp to finalize the design, confirm pricing, and arrange delivery.',
        },
      ],
    };

    this.injectJsonLd(schema);
  }

  /**
   * Clear all dynamically added JSON-LD scripts
   */
  clearJsonLd(): void {
    const scripts = document.querySelectorAll(
      'script[type="application/ld+json"][data-seo="true"]',
    );
    scripts.forEach((script) => script.remove());
  }

  /**
   * Helper: Update or create a meta tag
   */
  private updateTag(attribute: 'name' | 'property', value: string, content: string): void {
    this.meta.updateTag({ [attribute]: value, content });
  }

  /**
   * Helper: Update or create canonical link tag
   */
  private updateCanonical(href: string): void {
    // Remove existing canonical
    const existing = document.querySelector('link[rel="canonical"]');
    if (existing) {
      existing.remove();
    }

    // Add new canonical
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = href;
    document.head.appendChild(link);
  }

  /**
   * Helper: Inject JSON-LD script tag
   */
  private injectJsonLd(data: object): void {
    // Remove existing SEO JSON-LD
    this.clearJsonLd();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo', 'true');
    script.textContent = JSON.stringify(data, null, 2);
    document.head.appendChild(script);
  }

  /**
   * Extract numeric price from price estimate string (e.g., "₹45 / card" -> 45)
   */
  private extractPrice(priceEstimate: string): number {
    const match = priceEstimate.match(/₹?(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }
}

export interface SeoConfig {
  url?: string;
  title: string;
  description: string;
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  keywords?: string;
  robots?: string;
}

export interface BreadcrumbItem {
  name: string;
  url?: string;
}
