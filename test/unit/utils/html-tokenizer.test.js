import { describe, expect, test } from "vitest";
import { transformHtml } from "#utils/html-tokenizer.js";

describe("html-tokenizer", () => {
  describe("transformHtml", () => {
    test("passes through text content", () => {
      const result = transformHtml("Hello world", (token) => token);
      expect(result).toBe("Hello world");
    });

    test("passes through comments", () => {
      const result = transformHtml("<!-- comment -->", (token) => token);
      expect(result).toBe("<!-- comment -->");
    });

    test("passes through doctype", () => {
      const result = transformHtml("<!DOCTYPE html>", (token) => token);
      expect(result).toBe("<!DOCTYPE html>");
    });

    test("passes through start and end tags", () => {
      const result = transformHtml("<p>Text</p>", (token) => token);
      expect(result).toBe("<p>Text</p>");
    });

    test("passes through self-closing tags", () => {
      const result = transformHtml("<br />", (token) => token);
      expect(result).toBe("<br />");
    });

    test("passes through tags with quoted attributes", () => {
      const result = transformHtml(
        '<a href="test.html">Link</a>',
        (token) => token,
      );
      expect(result).toBe('<a href="test.html">Link</a>');
    });

    test("passes through tags with boolean attributes", () => {
      const result = transformHtml("<input disabled>", (token) => token);
      expect(result).toContain("disabled");
    });

    test("throws error for unknown token types", () => {
      // Transform returns a token with an unknown type
      expect(() =>
        transformHtml("<div></div>", (token) => ({
          ...token,
          type: "Unknown",
        })),
      ).toThrow("Unknown token type: Unknown");
    });

    test("allows modifying tokens", () => {
      const html = "<p>Text</p>";
      const result = transformHtml(html, (token) => {
        if (token.type === "StartTag" && token.tagName === "p") {
          return { ...token, tagName: "div" };
        }
        if (token.type === "EndTag" && token.tagName === "p") {
          return { ...token, tagName: "div" };
        }
        return token;
      });
      expect(result).toBe("<div>Text</div>");
    });

    test("allows adding attributes to tags", () => {
      const html = "<a>Link</a>";
      const result = transformHtml(html, (token) => {
        if (token.type === "StartTag" && token.tagName === "a") {
          return {
            ...token,
            attributes: [...token.attributes, ["href", "test.html", true]],
          };
        }
        return token;
      });
      expect(result).toBe('<a href="test.html">Link</a>');
    });

    test("preserves escaped HTML entities in text nodes", () => {
      const html = "<pre><code>&lt;p&gt;A &amp; B&lt;/p&gt;</code></pre>";
      expect(transformHtml(html, (token) => token)).toBe(html);
    });

    test("preserves escaped quotes and ampersands in quoted attributes", () => {
      const html =
        '<a href="https://example.com?a=1&amp;b=2" title="Say &quot;hi&quot;">Link</a>';
      expect(transformHtml(html, (token) => token)).toBe(html);
    });

    test("keeps script and style bodies unescaped while escaping text after closing script", () => {
      const html =
        '<script>const f = (a) => a > 1 && a < 5;</script><style>.a > .b {}</style><script src="app.js"></script><p>&lt;b&gt;ok&lt;/b&gt;</p>';
      expect(transformHtml(html, (token) => token)).toBe(html);
    });
  });
});
