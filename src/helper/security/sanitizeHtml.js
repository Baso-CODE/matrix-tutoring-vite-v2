import DOMPurify from "dompurify";

const FORBID_TAGS = [
  "style",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "meta",
  "link",
  "base",
];

let hookReady = false;

function ensureHook() {
  if (hookReady) return;
  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A" && node.getAttribute("target") === "_blank") {
      node.setAttribute("rel", "noopener noreferrer");
    }
  });
  hookReady = true;
}

export function sanitizeHtml(dirty) {
  ensureHook();
  return DOMPurify.sanitize(String(dirty ?? ""), {
    USE_PROFILES: { html: true },
    FORBID_TAGS,
    ALLOW_DATA_ATTR: false,
  });
}

export function sanitizeInline(dirty) {
  return DOMPurify.sanitize(String(dirty ?? ""), {
    ALLOWED_TAGS: ["b", "strong", "i", "em", "u", "span", "br", "sup", "sub"],
    ALLOWED_ATTR: [],
  });
}
