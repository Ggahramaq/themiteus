"use client";

import { motion, type Variants } from "framer-motion";
import { Fragment, type ReactNode } from "react";

// Keep authored links safe while allowing local paths, anchors, HTTP(S), and email.
function safeHref(href: string) {
  const value = href.trim();
  if (/^(?:https?:|mailto:)/i.test(value) || /^(?:\/(?!\/)|#|\.\.?\/)/.test(value)) return value;
  return /^[a-z0-9][^:\s]*$/i.test(value) ? value : undefined;
}

export function InlineMarkdown({ text, wordVariants }: { text: string; wordVariants?: Variants }) {
  let key = 0;
  const plain = (value: string): ReactNode => wordVariants ? value.split(/(\s+)/).map(part => /^\s+$/.test(part) ? part : part ? <motion.span className="about-paragraph-word" variants={wordVariants} key={key++}>{part}</motion.span> : null) : value;
  const parse = (value: string): ReactNode[] => {
    const result: ReactNode[] = [];
    const pattern = /\\([\\`*_[\]()])|\[([^\]]+)\]\(([^\s)]+)(?:\s+"[^"]*")?\)|(\*\*|__)(.+?)\4|(\*|_)([^\n]+?)\6/g;
    let cursor = 0;
    for (const match of value.matchAll(pattern)) {
      const index = match.index;
      if (index > cursor) result.push(<Fragment key={key++}>{plain(value.slice(cursor, index))}</Fragment>);
      if (match[1]) result.push(<Fragment key={key++}>{plain(match[1])}</Fragment>);
      else if (match[2]) {
        const href = safeHref(match[3]);
        result.push(href ? <a href={href} key={key++}>{parse(match[2])}</a> : <Fragment key={key++}>{parse(match[2])}</Fragment>);
      } else if (match[4]) result.push(<strong key={key++}>{parse(match[5])}</strong>);
      else result.push(<em key={key++}>{parse(match[7])}</em>);
      cursor = index + match[0].length;
    }
    if (cursor < value.length) result.push(<Fragment key={key++}>{plain(value.slice(cursor))}</Fragment>);
    return result;
  };
  return <>{parse(text)}</>;
}
