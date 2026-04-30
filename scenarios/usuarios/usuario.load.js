import { sleep } from 'k6';
import { loadOptions } from '../../config/base.config.js';
import { thinkTimeSeconds } from '../../config/env.js';
import { usuarioPayload, usuarioRegistroPayload } from '../../data/load.data.js';
import { responseData } from '../../services/http.service.js';
import {
  crearUsuario,
  iniciarSesion,
  listarUsuarios,
  obtenerSaldoUsuario,
  obtenerUsuarioPorId,
  registrarUsuario
} from '../../services/usuario.service.js';

export const options = loadOptions;

export default function () {
  const crearResponse = crearUsuario(usuarioPayload());
  const usuarioCreado = responseData(crearResponse);

  const registroPayload = usuarioRegistroPayload();
  const registroResponse = registrarUsuario(registroPayload);
  const usuarioRegistrado = responseData(registroResponse);

  listarUsuarios();

  if (usuarioCreado && usuarioCreado.id) {
    obtenerUsuarioPorId(usuarioCreado.id);
    obtenerSaldoUsuario(usuarioCreado.id);
  }

  if (usuarioRegistrado && usuarioRegistrado.id) {
    iniciarSesion({
      correo: registroPayload.correo,
      contrasena: registroPayload.contrasena
    });
    obtenerUsuarioPorId(usuarioRegistrado.id);
    obtenerSaldoUsuario(usuarioRegistrado.id);
  }

  sleep(thinkTimeSeconds);
}
