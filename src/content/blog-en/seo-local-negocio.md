---
title: "Local SEO: how to rank your business in Google's local searches"
description: "Learn to optimise your business's local SEO: Google Business Profile, NAP consistency, reviews, citations and local keywords to dominate Google Maps."
pubDate: 2025-06-10
author: "Pablo Alcalde García"
tags: ["seo", "local-seo", "google-business", "local-business"]
draft: false
---

## What local SEO is

Local SEO is the set of strategies aimed at improving a business's visibility in search results for queries with geographic intent. When someone searches for "plumber in Seville", "restaurant near me" or "dental clinic downtown Madrid", Google shows results personalised to the user's location.

These local results appear in two forms:

- **Local Pack (or Map Pack)**: the block with the Google Maps map and the three most relevant local business listings that appears at the top of results for local searches.
- **Localised organic results**: the usual list of results, but filtered and ordered with a preference for businesses in the area.

For any business with a physical presence or that serves customers in a specific geographic area (even if it is only online but located in a region), local SEO is an absolute priority. 46% of all Google searches have local intent, and 88% of users who search for a local business on their phone visit or call the business within 24 hours.

## Google Business Profile: the pillar of local SEO

Google Business Profile (formerly Google My Business) is the business listing that appears on Google Maps and in the information panel beside search results. It is completely free and is the most decisive factor for appearing in the Local Pack.

### How to optimise your Google Business Profile

**1. Claim and verify your listing**

If your business already appears on Google Maps but you haven't claimed the listing, it may be an automatically generated one. Go to [business.google.com](https://business.google.com) and claim ownership. Google will send you a postcard with a verification code, or may offer verification by phone or video.

**2. Complete all the information**

Incomplete listings rank worse. Fill in without exception:

- Business name (exactly as it appears in the physical world, without adding keywords artificially)
- Primary category and secondary categories
- Exact address
- Phone number
- Website
- Opening hours (including public holidays and special hours)
- Business description (up to 750 characters, include keywords naturally)

**3. Select the right categories**

The primary category is the most influential factor in the listing. Choose the most specific one possible to describe your main business. Secondary categories let you appear in additional searches.

**4. Add quality photos**

Listings with photos receive 42% more requests for directions on Google Maps and 35% more clicks to the website. Add:

- A cover photo representative of the business
- A profile photo (usually the logo)
- Photos of the interior and exterior
- Photos of the team and the work process
- Photos of products or services

Update photos regularly; Google values recent activity.

**5. Publish Google Posts regularly**

Google Posts are updates (news, offers, events) that appear directly on your listing. Publishing regularly (at least once a week) tells Google that the business is active and up to date.

**6. Activate services and products**

If you have a shop, restaurant or clinic, you can list your products or services directly on the listing. This increases the information visible in the Local Pack and improves conversion.

## NAP consistency: consistent name, address and phone

One of the most important factors in local SEO is NAP (Name, Address, Phone) consistency: your business's name, address and phone number must be exactly the same everywhere they appear on the internet.

If your address on Google Business Profile is "Calle Mayor 15, 2ºB" but your website shows "C/ Mayor 15 2B" and a directory shows "C. Mayor nº15, piso 2", Google may doubt the consistency of the information and penalise your local rankings.

**Where to check and maintain NAP consistency:**

- Your website (especially in the footer and the contact page)
- Google Business Profile
- Bing Places
- Apple Maps
- Industry directories (TripAdvisor, Booking, Doctoralia, Infocif...)
- General directories (Páginas Amarillas, Yelp, Foursquare)
- Social media profiles

Tools such as Moz Local, Whitespark or BrightLocal help you audit and update your NAP across many directories centrally.

## Reviews: the most powerful trust factor

Google reviews are a critical local ranking factor, but their impact goes beyond SEO: they are the main decision element for users who see your listing. A business with 200 reviews and a 4.5-star average will always convert better than one with 10 reviews and 5 stars.

### How to get more reviews

- Ask your satisfied customers for a review directly, in person or by email or WhatsApp after the purchase or service
- Create a direct link to your listing's review page and share it (in your email signature, on receipts, on business cards)
- Set up an automatic follow-up email that invites the customer to leave a review
- Train your team to ask for reviews naturally at the end of every positive interaction

**Important:** never buy reviews or ask friends or family to write them without having been real customers. Google is increasingly effective at detecting fake reviews and may suspend your listing.

### How to respond to reviews

Respond to all reviews, both positive and negative. Responses show that the business is active and that you care about customer satisfaction.

- **Positive reviews**: thank the customer specifically for what they mention, personalise the response
- **Negative reviews**: respond calmly and with empathy, explain your position without getting into conflict, offer a solution and move the conversation to a private channel

## Local citations

Citations are mentions of your business (with or without a link) on other websites. They are the local equivalent of backlinks: they tell Google that your business exists, that it is where it says it is and that it is relevant in its category.

**Types of citations:**

- **General directories**: Páginas Amarillas, Yelp, Foursquare, Hotfrog
- **Industry directories**: TripAdvisor (hospitality), Doctoralia (doctors), Infojobs/LinkedIn (recruitment), Booking (accommodation)
- **Newspapers and local media**: a mention in the local online newspaper with your address is very valuable
- **Chambers of commerce and associations**: they usually have member listings

The number of citations matters, but so do the quality and consistency of the NAP on each one.

## Local keywords: how to research and use them

Local keywords combine the search term with a geographic location. They can be explicit ("lawyer in Bilbao") or implicit ("lawyer near me").

**How to find local keywords:**

- Use Google Keyword Planner filtering by geographic region
- Review real searches in Google Search Console filtering by country/region
- Search for your services on Google and inspect the autocomplete suggestions with different cities or neighbourhoods

**Where to include local keywords:**

- Title tag and H1 of service pages
- Meta description
- Content of service and contact pages
- Google Business Profile description
- Alt text of relevant images
- LocalBusiness structured data

If you have multiple locations, create a separate landing page for each one, with unique content tailored to that location.

## LocalBusiness structured data

The `LocalBusiness` schema markup unambiguously tells Google that your site represents a local business with a physical address. It is implemented in JSON-LD format.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Your business name",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle Mayor 15",
    "addressLocality": "Madrid",
    "postalCode": "28001",
    "addressCountry": "ES"
  },
  "telephone": "+34 91 123 45 67",
  "url": "https://yourdomain.com",
  "openingHours": "Mo-Fr 09:00-18:00",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 40.4168,
    "longitude": -3.7038
  }
}
</script>
```

## Google Maps: specific ranking factors

The Google Maps Local Pack has its own ranking factors, slightly different from traditional organic SEO:

- **Proximity**: the physical distance from the business to the user is decisive. You can't control it directly, but you can choose your service area carefully in Google Business Profile.
- **Relevance**: how well your listing matches the user's search. Correct categories, a detailed description and keywords on the listing improve relevance.
- **Prominence**: based on reviews, backlinks, mentions on the web and the overall activity of the listing.

Local SEO is one of the areas of search optimisation with the highest return on investment for physical or localised service businesses. Unlike national SEO, where you compete with all of Spain, local SEO lets you dominate a more accessible geographic niche and turn that traffic into real customers a few kilometres from your premises.
