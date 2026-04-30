import { get, patch, post, put } from './http.service.js';

const basePath = '/api/v1/reglas-acumulacion';

export function crearReglaAcumulacion(payload) {
  return post(basePath, payload, 'POST /reglas-acumulacion');
}

export function listarReglasAcumulacion() {
  return get(basePath, 'GET /reglas-acumulacion');
}

export function obtenerReglaAcumulacionPorId(id) {
  return get(`${basePath}/${id}`, 'GET /reglas-acumulacion/:id');
}

export function actualizarReglaAcumulacion(id, payload) {
  return put(`${basePath}/${id}`, payload, 'PUT /reglas-acumulacion/:id');
}

export function cambiarEstadoReglaAcumulacion(id, estado) {
  return patch(`${basePath}/${id}/estado`, { estado }, 'PATCH /reglas-acumulacion/:id/estado');
}
