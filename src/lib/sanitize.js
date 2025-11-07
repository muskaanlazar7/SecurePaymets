import DOMPurify from "dompurify";
export function safeHTML(unsafe) {
  return DOMPurify.sanitize(unsafe, {
    ALLOWED_TAGS: ["b","i","u","strong","em","br"],
    ALLOWED_ATTR: []
  });
}
