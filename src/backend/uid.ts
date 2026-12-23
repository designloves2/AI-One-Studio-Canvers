// no imports here: the stores need it while the other modules are still loading
export const uid = (p = 'a') => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
