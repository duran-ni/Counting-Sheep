/**
 * Cuenta de forma asíncrona ovejas y lobos a partir de un array dado de valores booleanos.
 * @param {Array<boolean>} animalList - List containing true (sheep) and false (wolves).
 * @returns {Promise<string>} A promise that resolves with the descriptive outcome string.
 * @throws {Error} If the input is not an array or contains non-boolean values.
 */
export async function countAnimals(animalList) {
  // 1. Validación: Comprobar si el argumento de entrada es un array
  if (!Array.isArray(animalList)) {
    throw new Error('Invalid input: list must contain only boolean values');
  }

  // 2. Validación: Comprobar si todos los elementos dentro del array son estrictamente booleanos.
  const hasInvalidElements = animalList.some(animal => typeof animal !== 'boolean');
  if (hasInvalidElements) {
    throw new Error('Invalid input: list must contain only boolean values');
  }

  // 3. Simulación asíncrona: Simular el retraso en la obtención o el procesamiento de la base de datos.
  await new Promise(resolve => setTimeout(resolve, 50));

  // 4. Procesamiento: Contar ovejas (verdadero) y lobos (falso) usando reduce
  const { sheepCount, wolvesCount } = animalList.reduce(
    (accumulator, isSheep) => {
      if (isSheep) {
        accumulator.sheepCount += 1;
      } else {
        accumulator.wolvesCount += 1;
      }
      return accumulator;
    },
    { sheepCount: 0, wolvesCount: 0 }
  );

  // 5. Lógica: Evaluar escenarios y devolver mensajes correctos.
  if (wolvesCount === 0) {
    return `There are ${sheepCount} sheep in total`;
  }

  if (sheepCount === 0) {
    return 'UPS!!! A pack of hungry wolves';
  }

  if (sheepCount > wolvesCount) {
    return `${sheepCount} sheep escaped!!!`;
  }

  // Esto cubre el caso en que wolfsCount >= sheepCount
  return 'UPS!!! Wolves ate all the sheep';
}