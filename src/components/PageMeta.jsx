import { headTags } from "../data/site";

/**
 * Every page's <head> tags: tab title, search description, canonical URL and
 * link-preview (Open Graph / Twitter) tags. The tag list itself comes from
 * headTags() in site.js, which the build-time prerender script also uses.
 * React 19 moves these into <head> while the page is mounted and removes them
 * when you leave, so each page renders one <PageMeta>.
 *
 * Props: title, description, path, image, noindex (see headTags in site.js).
 */
export default function PageMeta(props) {
  return headTags(props).map(([Tag, attrs, text]) => (
    <Tag key={attrs.name ?? attrs.property ?? attrs.rel ?? Tag} {...attrs}>
      {text}
    </Tag>
  ));
}
