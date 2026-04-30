import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL, defaultHeaders } from '../config/env.js';

function isJsonOk(response) {
  try {
    return response.json('ok') === true;
  } catch (error) {
    return false;
  }
}

export function responseData(response) {
  try {
    return response.json('data');
  } catch (error) {
    return null;
  }
}

export function request(method, path, body, name) {
  const label = name || `${method} ${path}`;
  const payload = body === undefined ? null : JSON.stringify(body);
  const response = http.request(method, `${BASE_URL}${path}`, payload, {
    headers: defaultHeaders,
    tags: {
      endpoint: label
    }
  });

  check(response, {
    [`${label} status 2xx`]: (res) => res.status >= 200 && res.status < 300,
    [`${label} ok true`]: (res) => isJsonOk(res)
  });

  return response;
}

export function get(path, name) {
  return request('GET', path, undefined, name);
}

export function post(path, body, name) {
  return request('POST', path, body, name);
}

export function put(path, body, name) {
  return request('PUT', path, body, name);
}

export function patch(path, body, name) {
  return request('PATCH', path, body, name);
}
