
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

const CASES_PATH = path.join(process.cwd(), 'content', 'case-studies');

export function getAllCaseSlugs(){
  return fs.readdirSync(CASES_PATH).filter(f=>f.endsWith('.md')).map(f=>f.replace(/\.md$/, ''));
}

export function getCaseBySlug(slug){
  const full = path.join(CASES_PATH, slug + '.md');
  const file = fs.readFileSync(full, 'utf8');
  const { data, content } = matter(file);
  const html = marked.parse(content);
  return { meta: data, html };
}
