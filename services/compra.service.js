import { get, post } from './http.service.js';

const basePath = '/api/v1/compras';

export function registrarCompra(payload) {
  return post(basePath, payload, 'POST /compras');
}

export function listarCompras() {
  return get(basePath, 'GET /compras');
}

export function obtenerCompraPorId(id) {
  return get(`${basePath}/${id}`, 'GET /compras/:id');
}
