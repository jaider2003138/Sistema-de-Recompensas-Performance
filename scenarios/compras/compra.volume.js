import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
import {
  compraPayload,
  reglaAcumulacionPayload,
  usuarioPayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  listarCompras,
  obtenerCompraPorId,
  registrarCompra
} from '../../services/compra.service.js';
import { crearReglaAcumulacion } from '../../services/regla-acumulacion.service.js';
import { crearUsuario } from '../../services/usuario.service.js';

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('compras-volume-setup')));
  const compraIds = [];

  crearReglaAcumulacion(reglaAcumulacionPayload('compras-volume-setup'));

  if (usuario && usuario.id) {
    for (let i = 0; i < volumeSeedSize; i += 1) {
      const compra = responseData(registrarCompra(compraPayload(usuario.id, `compras-volume-${i}`)));

      if (compra && compra.compra_id) {
        compraIds.push(compra.compra_id);
      }
    }
  }

  return { compraIds };
}

export default function (data) {
  listarCompras();

  if (data.compraIds.length > 0) {
    obtenerCompraPorId(randomItem(data.compraIds));
  }

  sleep(thinkTimeSeconds);
}
