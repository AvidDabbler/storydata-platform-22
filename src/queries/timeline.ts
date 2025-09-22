import { readFile } from 'fs/promises';

export const getTimeline = async () => {
  const filePath = 'src/content/timeline/timeline.json'
  const content = await readFile(filePath, 'utf-8');
  const parsed = JSON.parse(content).events
  return parsed;
};


