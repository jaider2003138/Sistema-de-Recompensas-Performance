import { sleep } from 'k6';
import { volumeOptions } from '../../config/base.config.js';
import { thinkTimeSeconds, volumeSeedSize } from '../../config/env.js';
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

export const options = volumeOptions;

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function setup() {
  const usuarioIds = [];
  const usuariosRegistrados = [];

  for (let i = 0; i < volumeSeedSize; i += 1) {
    const usuario = responseData(crearUsuario(usuarioPayload(`usuarios-volume-${i}`)));

    if (usuario && usuario.id) {
      usuarioIds.push(usuario.id);
    }

    const registroPayload = usuarioRegistroPayload(`usuarios-registro-volume-${i}`);
    const usuarioRegistrado = responseData(registrarUsuario(registroPayload));

    if (usuarioRegistrado && usuarioRegistrado.id) {
      usuariosRegistrados.push({
        id: usuarioRegistrado.id,
        correo: registroPayload.correo,
        contrasena: registroPayload.contrasena
      });
    }
  }

  return { usuarioIds, usuariosRegistrados };
}

export default function (data) {
  listarUsuarios();

  if (data.usuarioIds.length > 0) {
    const usuarioId = randomItem(data.usuarioIds);
    obtenerUsuarioPorId(usuarioId);
    obtenerSaldoUsuario(usuarioId);
  }

  if (data.usuariosRegistrados.length > 0) {
    const usuario = randomItem(data.usuariosRegistrados);
    iniciarSesion({
      correo: usuario.correo,
      contrasena: usuario.contrasena
    });
    obtenerUsuarioPorId(usuario.id);
    obtenerSaldoUsuario(usuario.id);
  }

  sleep(thinkTimeSeconds);
}
