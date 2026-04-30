import { get } from './http.service.js';

const basePath = '/api/v1/movimientos';

export function listarMovimientos() {
  return get(basePath, 'GET /movimientos');
}

export function obtenerMovimientoPorId(id) {
  return get(`${basePath}/${id}`, 'GET /movimientos/:id');
}

export function listarMovimientosPorUsuario(usuarioId) {
  return get(`${basePath}/usuario/${usuarioId}`, 'GET /movimientos/usuario/:usuarioId');
}
