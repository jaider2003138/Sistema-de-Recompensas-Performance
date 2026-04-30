import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
import {
  compraPayload,
  redencionPayload,
  reglaAcumulacionPayload,
  reglaRedencionPayload,
  usuarioPayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import { registrarCompra } from '../../services/compra.service.js';
import { crearReglaAcumulacion } from '../../services/regla-acumulacion.service.js';
import { crearReglaRedencion } from '../../services/regla-redencion.service.js';
import {
  listarRedenciones,
  obtenerRedencionPorId,
  registrarRedencion
} from '../../services/redencion.service.js';
import { crearUsuario } from '../../services/usuario.service.js';

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('redenciones-volume-setup')));
  const redencionIds = [];

  crearReglaAcumulacion({
    ...reglaAcumulacionPayload('redenciones-volume-setup'),
    monto_base: 1,
    puntos_otorgados: 1
  });

  const reglaRedencion = responseData(
    crearReglaRedencion(reglaRedencionPayload('redenciones-volume-setup'))
  );

  if (usuario && usuario.id) {
    registrarCompra({
      ...compraPayload(usuario.id, 'redenciones-volume-setup'),
      valor_compra: 1000000
    });
  }

  if (usuario && usuario.id && reglaRedencion && reglaRedencion.id) {
    for (let i = 0; i < volumeSeedSize; i += 1) {
      const redencion = responseData(
        registrarRedencion(redencionPayload(usuario.id, reglaRedencion.id, `redenciones-volume-${i}`))
      );

      if (redencion && redencion.redencion_id) {
        redencionIds.push(redencion.redencion_id);
      }
    }
  }

  return { redencionIds };
}

export default function (data) {
  listarRedenciones();

  if (data.redencionIds.length > 0) {
    obtenerRedencionPorId(randomItem(data.redencionIds));
  }

  sleep(thinkTimeSeconds);
}
