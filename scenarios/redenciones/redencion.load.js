import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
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

export const options = loadOptions;

export function setup() {
  const usuario = responseData(crearUsuario(usuarioPayload('redenciones-setup')));
  crearReglaAcumulacion({
    ...reglaAcumulacionPayload('redenciones-setup'),
    monto_base: 1,
    puntos_otorgados: 1
  });

  if (usuario && usuario.id) {
    registrarCompra({
      ...compraPayload(usuario.id, 'redenciones-setup'),
      valor_compra: 1000000
    });
  }

  const reglaRedencion = responseData(crearReglaRedencion(reglaRedencionPayload('redenciones-setup')));

  return {
    usuarioId: usuario && usuario.id ? usuario.id : null,
    reglaRedencionId: reglaRedencion && reglaRedencion.id ? reglaRedencion.id : null
  };
}

export default function (data) {
  listarRedenciones();

  if (!data.usuarioId || !data.reglaRedencionId) {
    sleep(thinkTimeSeconds);
    return;
  }

  const redencionResponse = registrarRedencion(
    redencionPayload(data.usuarioId, data.reglaRedencionId)
  );
  const redencion = responseData(redencionResponse);

  if (redencion && redencion.redencion_id) {
    obtenerRedencionPorId(redencion.redencion_id);
  }

  sleep(thinkTimeSeconds);
}
