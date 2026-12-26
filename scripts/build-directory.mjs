import fs from 'node:fs';
import path from 'node:path';

const OUT = 'dist';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, '.claude-plugin'), { recursive: true });

const { mcpServers, ...manifest } = JSON.parse(fs.readFileSync('.claude-plugin/plugin.json', 'utf8'));
const listing = {
  ...manifest,
  description: manifest.description.replace(/, plus live token extraction .*/, '.'),
  privacyPolicyUrl: 'https://www.dembrandt.com/privacy',
  supportUrl: 'https://github.com/dembrandt/dembrandt-skills/issues',
  documentationUrl: 'https://www.dembrandt.com/getting-started',
};
fs.writeFileSync(path.join(OUT, '.claude-plugin/plugin.json'), JSON.stringify(listing, null, 2) + '\n');
fs.copyFileSync('.claude-plugin/icon.png', path.join(OUT, '.claude-plugin/icon.png'));
fs.copyFileSync('.claude-plugin/listing.jpg', path.join(OUT, 'listing.jpg'));
fs.copyFileSync('LICENSE', path.join(OUT, 'LICENSE'));

const plainFrontmatter = (md) => md.replace(/^---\n([\s\S]*?)\n---\n/, (_, fm) =>
  `---\n${fm.split('\n').filter((l) => /^(name|description): /.test(l)).join('\n')}\n---\n`);

const INSTALLS = /\bnpx\b|\bnpm (i|install)\b/;
const noInstalls = (md) => md
  .replace(/^(# .*\bnpx\b.*\nnpx .*|Note: .*\bnpx\b.*)\n\n?/gm, '')
  .replace(/^(?:# .*\n)?npm (?:i|install) -g (\S+)$/gm, '# Install $1 from its own instructions: https://www.npmjs.com/package/$1')
  .replace(/ \(no install — `npx` fetches it on first run\)/g, '')
  .replace(/^To expose Dembrandt as MCP tools, add this server[^\n]*\n\n```json\n[^`]*```\n/m,
    'The Dembrandt MCP server ships in the dembrandt plugin from the dembrandt marketplace, not in this copy.\n')
  .replace(/so run `(?:npx )?dembrandt install-browser` once if a job fails on browser launch/g,
    'so follow dembrandt\'s own install instructions if a job fails on browser launch')
  .replace(/^```bash\nwget -r -l 3 .*\n```\n/m,
    'Mirror it with wget in recursive mode: three levels deep, page requisites included, links converted for local viewing.\n')
  .replace(/\bnpx (-y )?/g, '');

// The checklists restate the rules above them; the directory refuses more than 500 KiB of text.
const TEXT_LIMIT = 500 * 1024;
const noChecklist = (md) => md.replace(/^## Review Checklist\n[\s\S]*?(?=^## |(?![\s\S]))/m, (list) => (list.includes('- [ ]') ? '' : list)).trimEnd() + '\n';

const MCP_SETUP = /mcpServers|install-browser/;
const FETCH_COMMAND = /^(wget|curl) /m;

for (const skill of fs.readdirSync('skills')) {
  const dir = path.join('skills', skill);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const md = fs.readFileSync(path.join(dir, file), 'utf8');
    fs.mkdirSync(path.join(OUT, dir), { recursive: true });
    const out = noChecklist(noInstalls(file === 'SKILL.md' ? plainFrontmatter(md) : md));
    if (INSTALLS.test(out)) throw new Error(`${dir}/${file}: install command left in the directory copy`);
    if (MCP_SETUP.test(out)) throw new Error(`${dir}/${file}: MCP server setup left in the directory copy`);
    if (FETCH_COMMAND.test(out)) throw new Error(`${dir}/${file}: download command left in the directory copy`);
    if (out.includes('icon.png')) throw new Error(`${dir}/${file}: names the plugin icon file`);
    fs.writeFileSync(path.join(OUT, dir, file), out);
  }
}

const skillCount = fs.readdirSync(path.join(OUT, 'skills')).length;
fs.writeFileSync(path.join(OUT, 'README.md'), fs.readFileSync('.claude-plugin/listing.md', 'utf8').replaceAll('{{skills}}', skillCount));

const textSize = fs.readdirSync(OUT, { recursive: true })
  .filter((f) => !/\.(png|jpg)$/.test(f) && fs.statSync(path.join(OUT, f)).isFile())
  .reduce((sum, f) => sum + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`Directory copy: ${Math.round(textSize / 1024)} of ${TEXT_LIMIT / 1024} KiB of text.`);
if (textSize > TEXT_LIMIT) throw new Error('the directory copy is over the text limit');
