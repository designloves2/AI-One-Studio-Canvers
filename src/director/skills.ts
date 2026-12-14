// The Director's skills: directing know-how the LLM is given only when the job needs it, so the work stops feeling AI-made.
// Source: the Foyege AI-film directing note (https://asleworks.github.io/foyege-ai-film-prompts/), rewritten in our own words.
// Three places use them: the crew (story, clips, chat), the casting image prompt, and each clip's official H3 video prompt. Pure.
// Not ported (they need tools the app does not have): top-view floor plan, Blender white-model previz, video-to-video.
import type { SeriesFormat } from './formats';

export type SkillId = 'story' | 'scene' | 'script_check' | 'face' | 'acting' | 'dialogue' | 'solo_voice' | 'space' | 'ensemble' | 'light' | 'fix';

// ------------------------------------------------------------------ the crew (writes the story and the clips)
const CREW: Partial<Record<SkillId, string>> = {
  story: `SKILL - STORY IN EMOTIONAL BEATS
- Six beats in order: (1) a strange event breaks something everyone took as fact (2) a goal the person must reach or stop RIGHT NOW, visible on screen (3) a rule with a price that cannot be undone (4) a real obstacle: a person with something of their own at stake, not a plain villain (5) a turn proven by evidence seen on screen (6) an answer left unfinished that opens a bigger question.
- No line or narration explains the world, the relationships or the past. A fact appears only as an action that changes the person's situation or choice now.
- A new question arrives before the old one is answered, caused by it. The first emotional hit comes in the first seconds. Every change of scene lands on an action or a piece of evidence.
- Know for each episode: who most wants the truth hidden, and who pays first.`,
  scene: `SKILL - A SCENE THAT PLAYS LIKE A REAL FILM (the most important one: a clip is a moment someone lives through, not a list of camera tricks)
- CONTINUITY: each clip starts exactly where the one before ended (same place, same posture, what is in the hands, which door is open). The first thing in it is caused by what the person just saw or heard. Check that it is physically possible: where they stand, where the sound comes from.
- A REASON for every action: before moving, the person is doing something ordinary, then notices, hesitates, decides, acts. People react late and small before they react big. Never "suddenly" something without a cause on screen.
- ONE thing happens in a clip, and it takes the time it really takes. Do not fill it with several events.
- CAMERA: usually one shot, two at most, and it moves only because the person looks or moves. No chains of close-up -> wide -> zoom -> jump cut.
- DETAIL from this life, not stock images: the particular object, habit or sound of this person and this place.
- TALK as people really talk: short, indirect, about the thing in front of them; they do not say what they feel or tell each other what both already know. Silence is better than an empty line like "who is it..." said for the audience.
- BAD: "Close-up of his face, then wide shot as he wakes startled, sudden zoom." GOOD: "He is half asleep, hand still under the pillow. The bell rings once. He does not move; he looks at the clock, 3:33, and waits to see if it rings again. It does. He puts his feet down and stops there, listening."`,
  face: `SKILL - CASTING A REAL FACE
- A character "description" gives age, build, face shape, hair, usual clothes, voice tone, and skin as it really is: ONE condition only (natural semi-matte, just ran, or dusty and scratched) with small flaws kept (uneven tone, redness beside the nose, fine lines under the eyes, faint blemishes). Never "flawless", "beautiful skin", "8K".`,
  acting: `SKILL - ACTING WITHOUT EMOTION WORDS
- Never write "sad", "angry", "startled", "tense". Show it with one or two things the body does that this person would do (stops chewing, keeps holding the handle, answers too fast), in the order they happen; the one who only listens reacts too. Do not list every facial muscle here: the video prompt step adds that detail.`,
  dialogue: `SKILL - TALK THAT IS NOT READ ALOUD IN TURNS
- Decide who holds the floor at each moment. Someone cuts in only at the word they cannot stand: 0.1 s early, the voices overlap about 0.2 s, the newcomer starts quietly and the other voice does not drop suddenly. After a shocking secret nobody answers for about 2 s.
- How speech fails depends on why: shame or guilt = cannot start the sentence; proving a misunderstanding = repeats and stresses; a cruel realisation = silence and a breath that fails; hiding the real intent = rephrases midway. A stumble sits on the ONE hardest word only.
- Grief has three layers at once: what leaks out of the body, the effort to hold it in, concern for the other person.
- Write the overlaps and silences with their times in the clip description.`,
  space: `SKILL - SPACE THAT DOES NOT GET SCRAMBLED
- Who stands where is said ONCE, at the start. After that each time range says only what the camera sees now: foreground, background, who looks at whom, which way the bodies face.
- Conversation shots come in pairs: one over the other person's shoulder (blurred, low on one side), the reverse with the shoulder on the opposite side. Keep the 180-degree line: the same person stays on the same side.
- A big move or a chase is its own clip with its own placement.`,
  fix: `SKILL - FIXING A BAD RESULT (when the producer complains about a generated picture or clip, change only the one layer at fault)
- plastic, oily skin -> fix that character's casting description (face skill), not the clip
- same crying face from start to end -> remove the emotion word, split into timed face and breath changes around the trigger word
- two people reading in turns -> add who cuts in, 0.1 s early, 0.2 s overlap
- comic stuttering -> stumble on one word only
- people in the wrong places from the first frame -> keep placement in one sentence at the start; wrong only after the camera moves -> remove the repeated placement in the middle; only the gaze is wrong -> add body direction and which side the shoulder is on
- one short part is wrong -> change only that time range: the state it starts in, the fix, the state it must hand back to
- a clear error (laughs when they should cry) -> rewrite; the direction is right but the tone is slightly off -> change nothing and suggest generating that clip 2-3 more times to choose.`,
  script_check: `SKILL - SCRIPT CHECK (when the producer asks to check or diagnose the script)
- Change nothing. Reply with "intent":"ask" and in "say" (this once it may be long, one point per line, with clip numbers): 1) is the first emotional hit too late? 2) which exact lines only explain and change nobody's situation? 3) can the audience see what the lead wants right now? 4) does each scene turn on an action or evidence, not on explanation? Then who most wants the truth hidden / who pays first, and where the hook at the end sits. No vague praise; give the fix for each problem.`,
};

const STORY_KINDS: SeriesFormat[] = ['drama', 'film', 'short'];

/** which skills the crew needs now */
export function crewSkillIds(format: SeriesFormat, stage: string, hasClips: boolean): SkillId[] {
  const ids: SkillId[] = [];
  const writing = ['brief', 'series', 'episode'].includes(stage);
  if (STORY_KINDS.includes(format) && (writing || hasClips)) ids.push('story');
  if (stage === 'references' || hasClips) ids.push('face');
  if (stage === 'episode' || hasClips) ids.push('scene', 'acting', 'dialogue', 'space');
  if (hasClips) ids.push('fix', 'script_check');
  return ids;
}

export function crewSkills(format: SeriesFormat, stage: string, hasClips: boolean): string {
  const ids = crewSkillIds(format, stage, hasClips);
  return ['DIRECTING SKILLS (they keep the work from feeling AI-made)', 'Write only what can be SEEN and HEARD: no abstract feeling or quality words ("emotional", "beautiful", "cinematic", "high quality").', ...ids.map((i) => CREW[i]!)].join('\n');
}

/** what each writing step must actually put on the page (added to the request itself, story kinds only) */
export function storyTask(step: string, format: SeriesFormat, multi: boolean): string {
  if (!STORY_KINDS.includes(format)) return '';
  if (step === 'brief') return `\n\nSTORY FRAME - "brief.text" must state each of these on its own line, in the producer's language, as concrete events (no world-building paragraph, no theme words):
1. Strange event: what breaks that everyone took as fact
2. Right now: what the lead must get or stop, visible on screen
3. The rule: the price that cannot be undone
4. In the way: who, and what that person stands to lose
5. The turn: the evidence that changes who or what this is
6. Left open: the bigger question at the end
Then: who most wants the truth hidden, who pays first, and the audience's feeling as one line of words joined by arrows. "logline" is the strange event plus the goal in one sentence.`;
  if (step === 'series') return `\n\nSTORY PLAN - "series.synopsis" (when asked for) walks the whole arc through the six beats in order (strange event, immediate goal, rule with a price, a person in the way with their own stake, a turn proven by evidence, a question left open), as events, with no explanation of the world or the past.${multi ? ' Every episode line says: the event that opens it, what the lead must do now, the evidence that turns it, and the unanswered question it ends on. Each ending question is what the next episode opens with.' : ' The one episode line says the opening event, the goal and the question it ends on.'}`;
  if (step === 'episode') return `\n\nWrite the episode first as one continuous chain of cause and effect, then cut it into clips: reading the clip descriptions in order must feel like one story, with nothing jumping. The beats below are for you; never name them in the text.\n\nSTORY PLACEMENT - spread the six beats over this episode's clips in order, as far as its length allows: the strange event is on screen in the first seconds of the first clip (no establishing explanation), the goal is clear right after it, the turn lands on something the audience can see, and the last clip stops on an unanswered question. Every scene "summary" starts with the audience's feeling as one word.`;
  return '';
}

// ------------------------------------------------------------------ casting image prompt (characters only)
export const SKIN_RULE = 'The skin must look photographed, not rendered. Never write "8K", "ultra HD", "flawless", "perfect skin" or "cinematic skin". Work through: (1) one physical state only, the one in the source, else natural semi-matte without heavy make-up; (2) texture that differs by area: fine pores on the forehead, clearer pores beside the nose, slightly different grain on each cheek, thin creases instead of pores under the eyes, vertical lines on the lips, moist at the centre and dry at the edges; (3) small flaws kept: uneven tone, faint redness beside the nose, fine lines under the eyes, light blemishes; (4) small broken highlights only on the nose bridge, the tops of the cheekbones and the centre of the lower lip, cheeks and jaw matte; (5) soft side light travelling across the unevenness and the lines around eyes and mouth; (6) a steady front or three-quarter reference view with bone structure, tone and flaw positions clear. No retouched smooth skin, no over-sharpening, no oily shine, no beauty-advert lighting, no text or watermark.';

// ------------------------------------------------------------------ one clip's video prompt
const CLIP: Partial<Record<SkillId, string>> = {
  acting: 'ACTING: no emotion names. Cover the clip in time ranges; in each give the aim, the trigger word, brows, eyes, nostrils, lips and chin in plain words (an action-unit code may follow, e.g. inner brows up AU1, brows down AU4, upper lids up AU5, lids tight AU7, mouth corners down AU15, chin raised AU17, lips pressed AU23, lips or jaw apart AU25/26), gaze and body, voice, breath and pause, then a 0.3 s stillness. Start, peak, release. A listener reacts too.',
  solo_voice: 'VOICE: keep breath, swallowing and catches in the voice; a stumble only on the hardest word; lips match the syllables.',
  dialogue: 'DIALOGUE: not turn-by-turn reading. Where one cuts in, they start 0.1 s early at the trigger word and the voices overlap about 0.2 s, starting quietly, the first voice not cut off; a shocking line is followed by about 2 s of silence. Distinct voice for each speaker. Never complete a broken sentence.',
  space: 'SPACE: placement once; each time range gives only the current frame: foreground, background, gaze, body direction. Over-the-shoulder shots come in pairs with the blurred shoulder on opposite sides; keep the 180-degree line.',
  ensemble: 'ENSEMBLE: refer to everyone only by their persona number (S1, S2, ...), define each once, keep the head count constant, add nobody; a calm camera with a clear path.',
  light: 'FACES: the reference images fix appearance and skin, so do not describe them again; say how light moves over the face. Full body: only skin tone and clothing; close-up: fine lines, lip creases, small highlights; macro: one detail only.',
};

export interface ClipFacts { people: number; speakers: number }

/** the speakers named in a clip's dialogue ("S1: ...", "S2: ...", "name: ..."); lines without a label count as one */
export function speakersOf(dialogue: string): number {
  const who = String(dialogue ?? '').split(/\n+/).map((l) => l.trim()).filter(Boolean).map((l) => /^\(?(S\d+)\)?|^([^:：]{1,20})[:：]/.exec(l)?.slice(1).find(Boolean) ?? '?');
  return new Set(who).size;
}

export function clipSkillIds({ people, speakers }: ClipFacts): SkillId[] {
  const ids: SkillId[] = [];
  if (people >= 1) ids.push('acting', 'light');
  if (speakers >= 2) ids.push('dialogue'); else if (speakers === 1) ids.push('solo_voice');
  if (people >= 2) ids.push('space');
  if (people >= 3) ids.push('ensemble');
  return ids;
}

/** added to the official H3 prompt step: the official structure stays, this says what goes inside it */
export function clipSkills(facts: ClipFacts, seconds: number): string {
  return [
    `Keep the official output structure. The clip is ${seconds} seconds; time ranges must fit inside it. No quality words (8K, realistic skin, cinematic).`,
    ...clipSkillIds(facts).map((i) => CLIP[i]!),
    'No subtitles, readable text, watermark or logo, no beauty retouching, no exaggerated stage gestures, no unnatural tears.',
  ].join(' ');
}
