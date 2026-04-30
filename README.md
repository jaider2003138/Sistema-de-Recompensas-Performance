# Pruebas Performance

Pruebas de carga con k6 para los modulos del sistema de recompensas.

## Configuracion

Por defecto las pruebas usan:

```text
http://localhost:3000
```

Puedes cambiar la URL con:

```bash
BASE_URL=http://localhost:3000 npm run load:usuarios
```

## Pruebas por modulo

```bash
npm run load:usuarios
npm run stress:usuarios
npm run endurance:usuarios
npm run volume:usuarios
```

El mismo patron aplica para los seis modulos:

```bash
npm run load:reglas-acumulacion
npm run load:compras
npm run load:reglas-redencion
npm run load:redenciones
npm run load:movimientos
```

## Ejecutar por tipo

```bash
npm run load:all
npm run stress:all
npm run endurance:all
npm run volume:all
```

Los reportes JSON se generan en `reports/`.

## Variables utiles

```bash
BASE_URL=http://localhost:3000 npm run load:usuarios
VOLUME_SEED_SIZE=100 npm run volume:movimientos
ENDURANCE_DURATION=2h ENDURANCE_VUS=50 npm run endurance:compras
```
