import { get, patch, post } from './http.service.js';

const basePath = '/api/v1/usuarios';

export function crearUsuario(payload) {
  return post(basePath, payload, 'POST /usuarios');
}

export function registrarUsuario(payload) {
  return post(`${basePath}/registro`, payload, 'POST /usuarios/registro');
}

export function iniciarSesion(payload) {
  return post(`${basePath}/login`, payload, 'POST /usuarios/login');
}

export function listarUsuarios() {
  return get(basePath, 'GET /usuarios');
}

export function obtenerUsuarioPorId(id) {
  return get(`${basePath}/${id}`, 'GET /usuarios/:id');
}

export function cambiarEstadoUsuario(id, estado) {
  return patch(`${basePath}/${id}/estado`, { estado }, 'PATCH /usuarios/:id/estado');
}

export function obtenerSaldoUsuario(id) {
  return get(`${basePath}/${id}/saldo`, 'GET /usuarios/:id/saldo');
}
