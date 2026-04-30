import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
import {
  compraPayload,
  reglaAcumulacionPayload,
  usuarioPayload
} from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import { crearReglaAcumulacion } from '../../services/regla-acumulacion.service.js';
import {
  listarCompras,
  obtenerCompraPorId,
  registrarCompra
} from '../../services/compra.service.js';
import { crearUsuario } from '../../services/usuario.service.js';

export const options = loadOptions;

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('compras-setup')));
  crearReglaAcumulacion(reglaAcumulacionPayload('compras-setup'));

  return {
    usuarioId: usuario && usuario.id ? usuario.id : null
  };
}

export default function (data) {
  listarCompras();

  if (!data.usuarioId) {
    sleep(thinkTimeSeconds);
    return;
  }

  const compraResponse = registrarCompra(compraPayload(data.usuarioId));
  const compra = responseData(compraResponse);

  if (compra && compra.compra_id) {
    obtenerCompraPorId(compra.compra_id);
  }

  sleep(thinkTimeSeconds);
}
