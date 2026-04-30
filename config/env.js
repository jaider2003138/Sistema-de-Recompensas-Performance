const rawBaseUrl = __ENV.BASE_URL || __ENV.API_BASE_URL || 'http://localhost:3000';

export const BASE_URL = rawBaseUrl.replace(/\/$/, '');
export const thinkTimeSeconds = Number(__ENV.THINK_TIME_SECONDS || 1);
export const volumeSeedSize = Number(__ENV.VOLUME_SEED_SIZE || 30);

export const defaultHeaders = {
  'Content-Type': 'application/json',
  Accept: 'application/json'
};
