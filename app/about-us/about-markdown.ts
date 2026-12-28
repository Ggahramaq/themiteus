export type AboutSection = {
  label: string;
  title: string;
  paragraphs: string[];
  items: { title: string; paragraphs: string[] }[];
};
export type AboutContentData = AboutSection[];

/** Statistics and challenge may appear in either order in translated source files. */
export function selectAboutSections(content: AboutContentData) {
  const [intro, story, third, fourth, solution, mission, name, team, journey] = content;
  const thirdIsStats = third.items.every(item => /^\d[\d,\s\u00a0\u202f]*$/.test(item.title));
  const [stats, challenge] = thirdIsStats ? [third, fourth] : [fourth, third];
  return { intro, story, challenge, stats, solution, mission, name, team, journey };
}

/** Section order is the layout contract; displayed copy lives in Markdown. */
export function parseAboutMarkdown(markdown: string): AboutContentData {
  const sections = markdown.replace(/\r\n?/g, "\n").split(/^---\s*$/m);
  if (sections.length !== 9) throw new Error("Invalid About Us Markdown: expected nine sections");
  return sections.map((source, index) => {
    const blocks = source.trim().split(/\n\s*\n/).map(block => block.trim().replace(/\n/g, " "));
    const expected = index === 0 ? /^#\s+(.+)/ : /^##\s+(.+)/;
    const heading = blocks[1]?.match(expected);
    if (!blocks[0] || !heading) throw new Error(`Invalid About Us Markdown: section ${index + 1} needs a label and heading`);
    const section: AboutSection = { label: blocks[0], title: heading[1], paragraphs: [], items: [] };
    for (const block of blocks.slice(2)) {
      const item = block.match(/^###\s+(.+)/);
      if (item) section.items.push({ title: item[1], paragraphs: [] });
      else if (/^#/.test(block)) throw new Error(`Invalid About Us Markdown: unexpected heading in section ${index + 1}`);
      else (section.items.at(-1)?.paragraphs ?? section.paragraphs).push(block);
    }
    const counts = [0, 0, 3, 3, 4, 4, 2, 2, 3];
    if (section.items.length !== counts[index] || section.items.some(item => !item.paragraphs.length && index !== 7)) {
      throw new Error(`Invalid About Us Markdown: incorrect items in section ${index + 1}`);
    }
    return section;
  });
}
