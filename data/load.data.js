function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function uniqueSuffix(context) {
  const vu = typeof __VU === 'undefined' ? 0 : __VU;
  const iteration = typeof __ITER === 'undefined' ? 0 : __ITER;

  return `${context}-${Date.now()}-${vu}-${iteration}-${randomNumber(1000, 9999)}`;
}

export function usuarioPayload(context = 'usuario-load') {
  const suffix = uniqueSuffix(context);

  return {
    tipo_documento: 'CC',
    numero_documento: `${Date.now()}${randomNumber(100000, 999999)}`,
    nombre: `Usuario ${suffix}`,
    correo: `${suffix}@load.test`,
    telefono: `300${randomNumber(1000000, 9999999)}`
  };
}

export function usuarioRegistroPayload(context = 'usuario-registro-load') {
  return {
    ...usuarioPayload(context),
    contrasena: 'secreta123'
  };
}

export function reglaAcumulacionPayload(context = 'regla-acumulacion-load') {
  const suffix = uniqueSuffix(context);

  return {
    nombre: `Regla acumulacion ${suffix}`,
    descripcion: 'Regla creada por prueba load',
    monto_base: 1000,
    puntos_otorgados: 1,
    estado: true
  };
}

export function reglaAcumulacionUpdatePayload(context = 'regla-acumulacion-update') {
  const suffix = uniqueSuffix(context);

  return {
    nombre: `Regla acumulacion actualizada ${suffix}`,
    descripcion: 'Regla actualizada por prueba load',
    monto_base: 2000,
    puntos_otorgados: 2,
    estado: true
  };
}

export function compraPayload(usuarioId, context = 'compra-load') {
  return {
    usuario_id: usuarioId,
    valor_compra: randomNumber(5000, 50000),
    origen: 'LOAD_TEST',
    observacion: `Compra load ${uniqueSuffix(context)}`
  };
}

export function reglaRedencionPayload(context = 'regla-redencion-load') {
  const suffix = uniqueSuffix(context);

  return {
    nombre: `Regla redencion ${suffix}`,
    descripcion: 'Regla creada por prueba load',
    puntos_requeridos: 1,
    valor_equivalente: 1000,
    estado: true
  };
}

export function reglaRedencionUpdatePayload(context = 'regla-redencion-update') {
  const suffix = uniqueSuffix(context);

  return {
    nombre: `Regla redencion actualizada ${suffix}`,
    descripcion: 'Regla actualizada por prueba load',
    puntos_requeridos: 2,
    valor_equivalente: 2000,
    estado: true
  };
}

export function redencionPayload(usuarioId, reglaRedencionId, context = 'redencion-load') {
  return {
    usuario_id: usuarioId,
    regla_redencion_id: reglaRedencionId,
    observacion: `Redencion load ${uniqueSuffix(context)}`
  };
}
