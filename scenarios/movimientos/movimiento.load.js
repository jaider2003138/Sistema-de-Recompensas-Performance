import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
import {
  compraPayload,
  reglaAcumulacionPayload,
  usuarioPayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import { registrarCompra } from '../../services/compra.service.js';
import { listarMovimientosPorUsuario, obtenerMovimientoPorId, listarMovimientos } from '../../services/movimiento.service.js';
import { crearReglaAcumulacion } from '../../services/regla-acumulacion.service.js';
import { crearUsuario } from '../../services/usuario.service.js';

export const options = loadOptions;

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('movimientos-setup')));
  crearReglaAcumulacion(reglaAcumulacionPayload('movimientos-setup'));

  if (usuario && usuario.id) {
    registrarCompra(compraPayload(usuario.id, 'movimientos-setup'));
  }

  const movimientos = usuario && usuario.id
    ? responseData(listarMovimientosPorUsuario(usuario.id))
    : [];

  const primerMovimiento = Array.isArray(movimientos) && movimientos.length > 0
    ? movimientos[0]
    : null;

  return {
    usuarioId: usuario && usuario.id ? usuario.id : null,
    movimientoId: primerMovimiento && primerMovimiento.id ? primerMovimiento.id : null
  };
}

export default function (data) {
  listarMovimientos();

  if (data.usuarioId) {
    listarMovimientosPorUsuario(data.usuarioId);
  }

  if (data.movimientoId) {
    obtenerMovimientoPorId(data.movimientoId);
  }

  sleep(thinkTimeSeconds);
}
