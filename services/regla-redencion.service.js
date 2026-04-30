import { get, patch, post, put } from './http.service.js';

const basePath = '/api/v1/reglas-redencion';

export function crearReglaRedencion(payload) {
  return post(basePath, payload, 'POST /reglas-redencion');
}

export function listarReglasRedencion() {
  return get(basePath, 'GET /reglas-redencion');
}

export function obtenerReglaRedencionPorId(id) {
  return get(`${basePath}/${id}`, 'GET /reglas-redencion/:id');
}

export function actualizarReglaRedencion(id, payload) {
  return put(`${basePath}/${id}`, payload, 'PUT /reglas-redencion/:id');
}

export function cambiarEstadoReglaRedencion(id, estado) {
  return patch(`${basePath}/${id}/estado`, { estado }, 'PATCH /reglas-redencion/:id/estado');
}
