// RunningHub money notices (node SPEC_RELAY_FR_RANGE_POINTS §4). The pages open in the system browser (the desktop shells do that for these addresses).
import { askAction, dialogOpen } from './dialog';
import { t } from '../i18n';

export const RECHARGE_URL = 'https://www.runninghub.ai/ko/vip-rights/9';
export const SUBSCRIBE_URL = 'https://www.runninghub.ai/ko/vip-rights/2?defaultPlan=year_top&trackSource=nav_pricing';
export const LOW_POINTS = 1000;

async function offer(title: string, body: string, button: string, url: string) {
  if (await askAction(`${t(title)}\n\n${body}`, t(button), t('Close'))) window.open(url, '_blank', 'noopener');
}
let warned = false;
/** once per page; waits if another question is on screen */
export function warnLowPoints(n: number) {
  if (warned || n >= LOW_POINTS || dialogOpen()) return;
  warned = true;
  void offer('Your RunningHub points are running low', t('{n}P left (under 1000P).').replace('{n}', n.toLocaleString()), 'Recharge points', RECHARGE_URL);
}
let warnedSub = false;
/** the account lookup itself says the API needs a subscription (the node shows this page once per page too) */
export function warnNeedSubscription(error: string) {
  if (warnedSub || dialogOpen() || !/\b(801|436)\b|APIKEY_UNSUPPORTED_FREE_USER|TASK_USER_EXCLAPI_REQUIRED/.test(error)) return;
  warnedSub = true;
  void offer('A RunningHub subscription is needed', t('The API works only on a paid subscription account.\nSubscribe and generate again.'), 'Open the subscription page', SUBSCRIBE_URL);
}
/** a refused or failed run: say what to buy */
export function moneyError(message: string) {
  if (/NOT_ENOUGH_WALLET|(RunningHub:\s*|^)416\b/.test(message)) void offer('Your RunningHub points are running low', t('The balance is too low, so the task was not accepted.\nRecharge and generate again.'), 'Recharge points', RECHARGE_URL);
  else if (/(RunningHub:\s*|^)(801|436)\b/.test(message)) void offer('A RunningHub subscription is needed', t('The API works only on a paid subscription account.\nSubscribe and generate again.'), 'Open the subscription page', SUBSCRIBE_URL);
}
