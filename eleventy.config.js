const { DateTime } = require("luxon");

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";
const pathPrefix = isGitHubPagesBuild ? "/current-reads/" : "/";

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addCollection("books", (collectionApi) => {
    return collectionApi
      .getFilteredByTag("books")
      .sort((a, b) => {
        const dateA = a.data.dateFinished || a.data.dateStarted || a.date;
        const dateB = b.data.dateFinished || b.data.dateStarted || b.date;
        return new Date(dateB) - new Date(dateA);
      });
  });

  eleventyConfig.addFilter("statusLabel", (status) => {
    const labels = {
      reading: "Currently reading",
      finished: "Finished",
      "want-to-read": "Want to read",
    };
    return labels[status] || status;
  });

  eleventyConfig.addFilter("stars", (rating) => {
    const raw = Number(rating);
    if (!raw || Number.isNaN(raw) || raw < 0.5) {
      return "";
    }

    const value = Math.min(5, Math.max(0.5, Math.round(raw * 2) / 2));
    const label = Number.isInteger(value) ? String(value) : value.toFixed(1);

    const starMarkup = Array.from({ length: 5 }, (_, index) => {
      const position = index + 1;

      if (value >= position) {
        return `<span class="star star--full">★</span>`;
      }

      if (value >= position - 0.5) {
        return `<span class="star star--half"><span class="star-bg">☆</span><span class="star-fill">★</span></span>`;
      }

      return `<span class="star star--empty">☆</span>`;
    }).join("");

    return `<span class="stars" aria-label="${label} out of 5 stars"><span class="stars-visual" aria-hidden="true">${starMarkup}</span></span>`;
  });

  eleventyConfig.addFilter("excerpt", (content, length = 120) => {
    if (!content) {
      return "";
    }

    const text = String(content)
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (text.length <= length) {
      return text;
    }

    return `${text.slice(0, length).trim()}…`;
  });

  eleventyConfig.addFilter("formatDate", (date) => {
    if (!date) {
      return "";
    }

    const parsed = date instanceof Date ? date : new Date(date);
    return DateTime.fromJSDate(parsed).toFormat("d MMM yyyy");
  });

  eleventyConfig.addFilter("currentYear", () => {
    return DateTime.now().toFormat("yyyy");
  });

  eleventyConfig.addFilter("bookUrl", (page) => {
    return `/books/${page.fileSlug}/`;
  });

  return {
    pathPrefix,
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
