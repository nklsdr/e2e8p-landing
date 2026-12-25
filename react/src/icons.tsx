// Die geprüften Bildmarken aus Coriginals (icons.py). Feste SVGs aus dieser Datei, nie aus content.json.
import { ICONS } from './icons.data';

export function Icon({ name, className }: { name?: string; className?: string }) {
  const svg = ICONS[name || ''] || ICONS[''];
  const html = className ? svg.replace('<svg ', `<svg class="${className}" `) : svg;
  // eslint-disable-next-line react/no-danger
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
}
