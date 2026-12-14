// Director skills: the right ones are picked for the job. Run: node scripts/test-director-skills.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'canvers-skills-'));
await build({ entryPoints: [path.join(root, 'src/director/skills.ts')], outfile: path.join(tmp, 's.mjs'), bundle: true, format: 'esm', platform: 'node', logLevel: 'silent' });
const S = await import(pathToFileURL(path.join(tmp, 's.mjs')).href);

let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

ok(same(S.crewSkillIds('drama', 'series', false), ['story']), 'writing the scenario: story only');
ok(same(S.crewSkillIds('drama', 'references', false), ['face']), 'casting: face only');
ok(!S.crewSkillIds('ad', 'episode', false).includes('story'), 'an ad gets no story beats');
ok(S.crewSkillIds('drama', 'execute', true).includes('fix') && S.crewSkillIds('drama', 'execute', true).includes('script_check'), 'with clips: fixing and script check');
ok(!S.crewSkills('drama', 'episode', true).includes('undefined'), 'every picked crew skill has its text');
ok(S.speakersOf('S1: 가\nS2: 나\nS1: 다') === 2 && S.speakersOf('') === 0 && S.speakersOf('혼잣말') === 1, 'speakers are counted');
ok(same(S.clipSkillIds({ people: 0, speakers: 0 }), []), 'an empty landscape: no acting skills');
ok(same(S.clipSkillIds({ people: 1, speakers: 1 }), ['acting', 'light', 'solo_voice']), 'one person');
ok(same(S.clipSkillIds({ people: 3, speakers: 2 }), ['acting', 'light', 'dialogue', 'space', 'ensemble']), 'three people talking');
ok(!S.clipSkills({ people: 3, speakers: 2 }, 10).includes('undefined'), 'every picked clip skill has its text');

ok(S.storyTask('brief', 'drama', true).includes('Strange event') && S.storyTask('series', 'drama', true).includes('Every episode line') && S.storyTask('episode', 'film', false).includes('first clip'), 'brief, scenario and episode requests ask for the beats');
ok(S.storyTask('brief', 'ad', false) === '' && S.storyTask('references', 'drama', true) === '', 'not for an ad, not for casting');

fs.rmSync(tmp, { recursive: true, force: true });
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
