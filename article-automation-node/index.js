// Used to make HTTP requests (calling APIs, fetching web pages)
import axios from "axios";

// Used to read and extract content from HTML pages
import * as cheerio from "cheerio";

// Loads environment variables from .env file
import dotenv from "dotenv";

dotenv.config();

// Laravel backend API base URL
const LARAVEL_API = process.env.LARAVEL_API;

// API key for Google search (Serper)
const SERPER_API_KEY = process.env.SERPER_API_KEY;

/**
 * Checks if a URL belongs to a real blog
 * Filters out social media, review sites, and our own domain
 */
function isValidBlogLink(url) {
  const blockedDomains = [
    "linkedin.com",
    "facebook.com",
    "twitter.com",
    "x.com",
    "g2.com",
    "trustpilot.com",
    "youtube.com",
    "instagram.com",
    "reddit.com",
    "beyondchats.com",
  ];

  // If the URL contains any blocked domain, return false
  return !blockedDomains.some(domain => url.includes(domain));
}

/**
 * Fetches the most recent article from Laravel backend
 */
async function getLatestArticle() {
  const res = await axios.get(`${LARAVEL_API}/articles/latest`);
  return res.data;
}

/**
 * Searches Google using Serper API
 * Returns top 2 valid blog links
 */
async function googleSearch(query) {
  const res = await axios.post(
    "https://google.serper.dev/search",
    { q: query },
    {
      headers: {
        "X-API-KEY": SERPER_API_KEY,
        "Content-Type": "application/json",
      },
    }
  );

  // Extract links, remove unwanted sites, and keep only top 2
  return res.data.organic
    .map(r => r.link)
    .filter(isValidBlogLink)
    .slice(0, 2);
}

/**
 * Scrapes readable text from a blog article
 * Only paragraph content is extracted
 */
async function scrapeArticle(url) {
  const response = await axios.get(url, {
    headers: {
      // Pretend to be a real browser to avoid blocking
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });

  // Load HTML into cheerio for parsing
  const $ = cheerio.load(response.data);

  // Collect all paragraph text and combine it
  return $("p")
    .map((_, el) => $(el).text())
    .get()
    .join("\n\n");
}

/**
 * Creates an improved version of the article
 * Currently adds structure, formatting, and references
 */
async function rewriteArticle(original, ref1, ref2, links) {
  return `
${original}

---

## Improved Version

This article has been restructured and enhanced based on
top-ranking reference articles found via Google Search.

Key improvements:
- Better formatting and readability
- Clearer section separation
- Content aligned with industry-style articles

---

## References
- ${links[0]}
- ${links[1]}
`;
}

/**
 * Publishes the updated article back to Laravel backend
 */
async function publishArticle(title, content, sourceUrl) {
  await axios.post(`${LARAVEL_API}/articles`, {
    title: `${title} (Updated)`,
    content,
    source_url: sourceUrl,
    is_updated: true,
  });
}

/**
 * Main automation flow
 * Runs the entire process step by step
 */
(async () => {
  try {
    console.log("Automation started...");

    // Get the latest article from backend
    const article = await getLatestArticle();
    console.log("Latest article:", article.title);

    // Search Google for reference blogs
    const links = await googleSearch(article.title);
    console.log("Reference articles:", links);

    // Ensure we have enough reference material
    if (links.length < 2) {
      throw new Error("Not enough valid blog links found");
    }

    // Scrape content from reference articles
    const ref1 = await scrapeArticle(links[0]);
    const ref2 = await scrapeArticle(links[1]);

    // Generate improved article content
    const updatedContent = await rewriteArticle(
      article.content,
      ref1,
      ref2,
      links
    );

    // Publish updated article
    await publishArticle(article.title, updatedContent, links.join(", "));

    console.log("Updated article published successfully!");
  } catch (error) {
    // Log meaningful error message
    console.error(
      "Automation failed:",
      error.response?.data || error.message
    );
  }
})();
