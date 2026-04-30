import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
import {
  compraPayload,
  reglaAcumulacionPayload,
  usuarioPayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import { registrarCompra } from '../../services/compra.service.js';
import {
  listarMovimientos,
  listarMovimientosPorUsuario,
  obtenerMovimientoPorId
} from '../../services/movimiento.service.js';
import { crearReglaAcumulacion } from '../../services/regla-acumulacion.service.js';
import { crearUsuario } from '../../services/usuario.service.js';

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('movimientos-volume-setup')));
  const movimientoIds = [];

  crearReglaAcumulacion(reglaAcumulacionPayload('movimientos-volume-setup'));

  if (usuario && usuario.id) {
    for (let i = 0; i < volumeSeedSize; i += 1) {
      registrarCompra(compraPayload(usuario.id, `movimientos-volume-${i}`));
    }

    const movimientos = responseData(listarMovimientosPorUsuario(usuario.id));

    if (Array.isArray(movimientos)) {
      movimientos.forEach((movimiento) => {
        if (movimiento.id) {
          movimientoIds.push(movimiento.id);
        }
      });
    }
  }

  return {
    usuarioId: usuario && usuario.id ? usuario.id : null,
    movimientoIds
  };
}

export default function (data) {
  listarMovimientos();

  if (data.usuarioId) {
    listarMovimientosPorUsuario(data.usuarioId);
  }

  if (data.movimientoIds.length > 0) {
    obtenerMovimientoPorId(randomItem(data.movimientoIds));
  }

  sleep(thinkTimeSeconds);
}
