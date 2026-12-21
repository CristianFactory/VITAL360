# VITAL360

Aplicación de bienestar y seguimiento personal para adultos (18+). VITAL360 está planteada como una experiencia **offline-first**: las funciones esenciales y los registros se mantienen en el dispositivo.

## Estado actual
Fundación técnica inicial: React + TypeScript + Vite, diseño responsive, navegación principal, IndexedDB mediante Dexie y estructura modular para nutrición, peso, actividad, sueño, hidratación, salud, bienestar y análisis.

## Requisitos
- Node.js 20 o superior recomendado
- npm 10 o superior

## Ejecutar
```bash
npm install
npm run dev
```

## Comprobar
```bash
npm test
npm run build
```

## Principios de producto y seguridad
1. Los registros personales permanecen localmente por defecto.
2. No se envían datos de salud a servicios publicitarios.
3. No se realizan diagnósticos ni se recomiendan tratamientos.
4. Los datos estimados se identifican como estimaciones.
5. Exportación, restauración y eliminación de datos deberán probarse antes de publicar.
6. IA, nube, Health Connect y AdMob permanecen desactivados hasta implementar consentimiento, permisos y documentación.
7. No almacenar credenciales, claves privadas ni secretos en el repositorio.

## Próximos hitos
1. Completar perfil, preferencias y objetivos.
2. Implementar peso y nutrición con validación de cálculos.
3. Implementar actividad, sueño e hidratación.
4. Implementar registros de salud y bienestar con controles reforzados.
5. Añadir informes y análisis.
6. Diseñar privacidad e integraciones Android antes de activar monetización.
