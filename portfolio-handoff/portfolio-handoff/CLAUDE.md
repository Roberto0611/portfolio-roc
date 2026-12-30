# Portfolio de Roberto Ochoa

Lee `PLAN.md` completo antes de escribir código.

- La fuente de verdad visual son `diseno/escritorio.html` y `diseno/celular.html`. Lee sus valores exactos; las capturas solo sirven para comparar.
- Los textos, los premios y los números salen de `contenido/sitio.json`. No los escribas dentro de los componentes.
- Agregar un proyecto debe requerir solo el JSON y una imagen. Si un cambio rompe eso, está mal.
- El sitio es 100 % estático y se publica en S3 con CloudFront. No uses funciones de servidor.
- No crees ni borres recursos de AWS sin el visto bueno de Roberto.
- Trabaja una fase a la vez y detente al terminar cada una para que Roberto la revise.
- Después de cada cambio visual, toma capturas a 1280x720 y 390x844 y compáralas con `diseno/capturas/`.
- Nada de animaciones en bucle.
- Pregunta antes de agregar dependencias que no estén en el plan.
