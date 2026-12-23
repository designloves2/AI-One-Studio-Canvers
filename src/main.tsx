import { claimWindow } from './backend/windowSlot';

// the stores read the browser's storage while they are made: this window's slot has to be known first
void claimWindow().finally(() => import('./boot'));
