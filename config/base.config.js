export const loadOptions = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.99']
  }
};

export const stressOptions = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 80 },
    { duration: '1m', target: 80 },
    { duration: '30s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000'],
    checks: ['rate>0.95']
  }
};

export const enduranceOptions = {
  stages: [
    { duration: __ENV.ENDURANCE_RAMP_UP || '1m', target: Number(__ENV.ENDURANCE_VUS || 10) },
    { duration: __ENV.ENDURANCE_DURATION || '5m', target: Number(__ENV.ENDURANCE_VUS || 10) },
    { duration: __ENV.ENDURANCE_RAMP_DOWN || '1m', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
    checks: ['rate>0.98']
  }
};

export const volumeOptions = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 5 },
    { duration: '30s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
    checks: ['rate>0.98']
  }
};
