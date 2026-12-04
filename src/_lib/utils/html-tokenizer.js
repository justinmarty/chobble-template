/**
 * HTML tokenizer utilities.
 *
 * Provides functions for tokenizing HTML and generating HTML from tokens.
 * Uses @nfrasser/simple-html-tokenizer for parsing.
 *
 * @typedef {import('#lib/types').HtmlAttribute} HtmlAttribute
 * @typedef {import('#lib/types').HtmlToken} HtmlToken
 * @typedef {import('#lib/types').TokenTransformFn} TokenTransformFn
 */
import { tokenize } from "@nfrasser/simple-html-tokenizer";
import { frozenSet } from "#utils/fp/set.js";

const RAW_TEXT_TAGS = frozenSet(["script", "style"]);

/** @param {string} str */
const escapeText = (str) =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** @param {string} str */
const escapeAttr = (str) => str.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * @param {boolean} inRawText
 * @param {any} token
 * @returns {boolean}
 */
const nextRawState = (inRawText, token) => {
  if (
    token.type === "StartTag" &&
    RAW_TEXT_TAGS.has(token.tagName.toLowerCase())
  ) {
    return true;
  }
  if (
    token.type === "EndTag" &&
    RAW_TEXT_TAGS.has(token.tagName.toLowerCase())
  ) {
    return false;
  }
  return inRawText;
};

/**
 * Token type to HTML string converters.
 * @type {Record<string, (token: any, inRawText: boolean) => string>}
 */
const TOKEN_CONVERTERS = {
  Chars: (t, inRawText) => (inRawText ? t.chars : escapeText(t.chars)),
  Comment: (t) => `<!--${t.chars}-->`,
  StartTag: (t) => {
    /** @param {[string, string, boolean]} attr */
    const serializeAttr = ([name, value, isQuoted]) =>
      !value
        ? name
        : isQuoted
          ? `${name}="${escapeAttr(value)}"`
          : `${name}=${value}`;
    const attrs = t.attributes.map(serializeAttr).join(" ");
    const attrStr = attrs ? ` ${attrs}` : "";
    return t.selfClosing
      ? `<${t.tagName}${attrStr} />`
      : `<${t.tagName}${attrStr}>`;
  },
  EndTag: (t) => `</${t.tagName}>`,
  Doctype: (t) => `<!DOCTYPE ${t.name}>`,
};

/**
 * Tokenize HTML, transform each token, and regenerate HTML.
 * @param {string} html - Input HTML string
 * @param {TokenTransformFn} transformFn - Function to transform each token
 * @returns {string} Transformed HTML string
 * @throws {Error} If an unknown token type is encountered
 */
const transformHtml = (html, transformFn) =>
  tokenize(html)
    .map(transformFn)
    .reduce(
      ({ out, inRawText }, token) => {
        const converter = TOKEN_CONVERTERS[token.type];
        if (!converter) {
          throw new Error(`Unknown token type: ${token.type}`);
        }
        return {
          out: out + converter(token, inRawText),
          inRawText: nextRawState(inRawText, token),
        };
      },
      { out: "", inRawText: false },
    ).out;

export { transformHtml };
