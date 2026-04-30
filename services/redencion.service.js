import { get, post } from './http.service.js';

const basePath = '/api/v1/redenciones';

export function registrarRedencion(payload) {
  return post(basePath, payload, 'POST /redenciones');
}

export function listarRedenciones() {
  return get(basePath, 'GET /redenciones');
}

export function obtenerRedencionPorId(id) {
  return get(`${basePath}/${id}`, 'GET /redenciones/:id');
}
