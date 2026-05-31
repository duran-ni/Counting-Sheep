# Counting Sheep and Wolves

#  📝 Descripción
Este proyecto consiste en el desarrollo de una función de lógica algorítmica y asíncrona en JavaScript orientada al conteo y análisis estadístico de poblaciones animales dentro de una lista de datos booleanos. 

El objetivo principal es determinar de forma precisa la cantidad de ovejas supervivientes (`true`) frente a la amenaza de los lobos (`false`), gestionando de manera robusta el control de errores frente a entradas de datos corrompidas o inválidas.

El proyecto está diseñado bajo un enfoque modular, asíncrono y guiado por pruebas unitarias automatizadas para asegurar su escalabilidad e integración en ecosistemas de desarrollo reales.

#  🔍 Análisis

El algoritmo procesa colecciones de datos basados en las siguientes premisas:

**Identificación de entidades:** Los valores lógicos `true` representan ovejas; los valores `false` representan lobos.

**Validación estricta de tipos:** El parámetro de entrada debe ser obligatoriamente un array y contener única y exclusivamente valores de tipo primitivo booleano. Cualquier anomalía lanzará una excepción controlada.

### Escenarios de Comportamiento (Input --> Output):
**1. Solo Ovejas:** Si la lista contiene únicamente `true`, se reporta el total: `"There are <quantity> sheep in total"`.

**2. Solo Lobos:** Si la lista contiene únicamente `false`, se alerta del peligro: `"UPS!!! A pack of hungry wolves"`.

**3. Población mayoritaria de ovejas:** Si hay más `true` que `false`, se calcula cuántas ovejas logran sobrevivir al ataque: `"\<quantity> sheep escaped!!!"`.

**4. Población mayoritaria o igual de lobos:** Si la cantidad de `false` es mayor o igual que la de `true`, se reporta la pérdida total de las ovejas: `"UPS!!! Wolves ate all the sheep"`.

#  🛠️ Planificación
Para garantizar la integridad del código y seguir las mejores prácticas de la industria, el desarrollo se divide en commits atómicos y un flujo de trabajo ramificado estricto:

**1. Configuración Inicial:** Inicialización del entorno Node.js, configuración de dependencias de testing (`Vitest`) y preparación de los archivos base en la rama `dev`.

**2. Creación de Rama Feature:** Creación de una rama aislada de desarrollo mediante la convención *kebab-case*: `feature/animal-counter-algorithm`.

**3. Implementación de Tests (TDD Approach):** Redacción de la suite de pruebas unitarias que cubran todos los criterios de aceptación y *edge cases* antes de dar por cerrada la lógica.

**4. Desarrollo de la Lógica Asíncrona:** Codificación modular de la función utilizando métodos declarativos del prototipo de Arrays.

**5. Integración:** Ejecución exitosa de los tests, fusión (*merge*) limpia hacia la rama `dev` y posterior eliminación de la rama de la funcionalidad para mantener el repositorio limpio.


#  💻 Tecnologías Utilizadas
* **JavaScript (ES6+):** Lenguaje principal utilizando arquitectura modular y manejo asíncrono (`Promises` / `async-await`).

* **Vitest:** Framework de testing ultra-rápido nativo para Vite, utilizado para asegurar el cumplimiento obligatorio de los tests unitarios.

* **Git:** Sistema de control de versiones gestionado bajo la metodología de desarrollo de ramas independientes y commits atómicos


# 🧮 Explicación del Algoritmo

La solución implementa una función asíncrona que optimiza el rendimiento del conteo de datos mediante un flujo estructurado de la siguiente manera:

**1. Validación de Tipo de Estructura:** Se verifica que el input sea un array nativo mediante `Array.isArray()`. Si no lo es, arroja inmediatamente un `TypeError`.

**2. Validación del Contenido (Sanitización):** Mediante el método `.every()`, se comprueba que todos los elementos pertenezcan estrictamente al tipo `boolean`, asegurando la inmunidad del algoritmo ante datos corruptos.

**3. Procesamiento de Datos Lineal:** Se utiliza el método declarativo `.reduce()` para computar en una sola iteración el total de ovejas (`true`) y el total de lobos (`false`), evitando bucles anidados innecesarios o lecturas redundantes de memoria.

**4. Evaluación de Condicionales Asíncronas:** Mediante una estructura de control limpia (`if...else if...else`), se evalúan las relaciones matemáticas de las variables resultantes para resolver la promesa con el mensaje string correspondiente.

# 📷 Captura Tests

![Unit Tests Passing](assets/tests.png)