import { Mission } from './types';
import { 
  generateNumerosExercises,
  generateOperacionesExercises,
  generateDineroExercises,
  generateIzquierdaDerechaExercises,
  generateLogicaExercises,
  generateProblemasExercises
} from './generators';

export const missions: Mission[] = [
  {
    id: 'numeros',
    title: 'Números',
    iconName: 'ListOrdered',
    color: 'bg-blue-400',
    lessonTitle: '¡Números hasta el 99!',
    lessonText: 'Recuerda: Los números se forman con decenas (grupos de 10) y unidades (sueltas). ¡Y juntos forman la tabla del 100!',
    exercises: [
      {
        id: 'num_1',
        type: 'MULTIPLE_CHOICE',
        instruction: '¿Qué número falta en este trozo de la tabla del 100?',
        questionVisual: { type: 'chart100', missing: 75, neighbors: { left: 74, right: 76, top: 65, bottom: 85 } },
        clue: 'Cuenta hacia adelante: setenta y cuatro, setenta y...',
        options: [
          { id: 'a', label: '75' },
          { id: 'b', label: '77' },
          { id: 'c', label: '70' }
        ],
        correctOptionId: 'a',
      },
      ...generateNumerosExercises(40)
    ]
  },
  {
    id: 'operaciones',
    title: 'Sumas y Restas',
    iconName: 'PlusSquare',
    color: 'bg-green-400',
    lessonTitle: '¡A calcular!',
    lessonText: 'Para sumar y restar, junta o quita decenas con decenas, y unidades con unidades.',
    exercises: [
      {
        id: 'op_1',
        type: 'MULTIPLE_CHOICE',
        instruction: 'Había 18 personas en el tren 🚂. Han bajado 11. ¿Cuántas personas siguen?',
        clue: 'Es una resta: 18 - 11',
        options: [
          { id: 'a', label: '7 personas' },
          { id: 'b', label: '29 personas' },
          { id: 'c', label: '8 personas' }
        ],
        correctOptionId: 'a',
      },
      ...generateOperacionesExercises(40)
    ]
  },
  {
    id: 'dinero',
    title: 'Monedas',
    iconName: 'Coins',
    color: 'bg-yellow-400',
    lessonTitle: '¡Vamos de compras!',
    lessonText: 'Usamos monedas de 1€ 🪙 y 2€ 🪙 y billetes de 5€ 💵, 10€ 💶 y 20€ 💷 para comprar.',
    exercises: [
      {
        id: 'din_1',
        type: 'MULTIPLE_CHOICE',
        instruction: 'Un paraguas ☂️ cuesta 32€. ¿Cómo lo pagarías?',
        clue: 'Busca los billetes que sumen 32. ¡Piensa en decenas y unidades!',
        options: [
          { id: 'a', visual: { type: 'money', items: [20, 10, 2] } },
          { id: 'b', visual: { type: 'money', items: [10, 5, 2] } },
          { id: 'c', visual: { type: 'money', items: [20, 20, 1] } }
        ],
        correctOptionId: 'a',
      },
      ...generateDineroExercises(40)
    ]
  },
  {
    id: 'izquierda-derecha',
    title: 'Izquierda y Derecha',
    iconName: 'Navigation',
    color: 'bg-red-400',
    lessonTitle: '¿Hacia dónde?',
    lessonText: 'Fíjate muy bien en las manos de los dibujos.',
    exercises: [
      {
        id: 'izq_1',
        type: 'MULTIPLE_CHOICE',
        instruction: '¿Con qué mano sujeta el niño la pelota 🏀?',
        questionVisual: { type: 'boy-ball', direction: 'front', hand: 'right' },
        clue: 'Si el niño te da la espalda, su derecha es tu derecha. Si está de frente, es modo espejo.',
        options: [
          { id: 'left', label: 'Mano Izquierda 👈' },
          { id: 'right', label: 'Mano Derecha 👉' }
        ],
        correctOptionId: 'right',
      },
      ...generateIzquierdaDerechaExercises(40)
    ]
  },
  {
    id: 'logica',
    title: 'Lógica',
    iconName: 'Puzzle',
    color: 'bg-purple-400',
    lessonTitle: '¡A pensar!',
    lessonText: 'Fíjate muy bien en los dibujos e intenta descubrir el patrón oculto.',
    exercises: [
      {
        id: 'log_2',
        type: 'MULTIPLE_CHOICE',
        instruction: 'Busca al intruso. ¿Qué NO pinta nada aquí?',
        questionVisual: { type: 'emoji', symbol: '🐶 🐱 🐭 ☂️ 🐹', count: 1 },
        clue: '¿Cuál no es un animal?',
        options: [
          { id: 'a', label: '☂️ Paraguas' },
          { id: 'b', label: '🐶 Perro' },
          { id: 'c', label: '🐭 Ratón' }
        ],
        correctOptionId: 'a',
      },
      ...generateLogicaExercises(40)
    ]
  },
  {
    id: 'problemas',
    title: 'Problemas',
    iconName: 'Lightbulb',
    color: 'bg-orange-400',
    lessonTitle: '¡Grandes Retos!',
    lessonText: 'Lee atentamente, fíjate en las pistas y resuelve el misterio.',
    exercises: [
      {
        id: 'prob_2',
        type: 'MULTIPLE_CHOICE',
        instruction: 'Helados vendidos hoy: 10 de fresa 🍓, 20 de vainilla 🍨. ¿Cuáles se vendieron más?',
        clue: '¿Qué número es más grande?',
        options: [
          { id: 'a', label: '🍓 Fresa' },
          { id: 'b', label: '🍨 Vainilla' }
        ],
        correctOptionId: 'b',
      },
      ...generateProblemasExercises(40)
    ]
  }
];

// Special Final Review taking random mix from all generators
export const finalReviewMission: Mission = {
  id: 'repaso',
  title: 'Repaso Final',
  iconName: 'Award',
  color: 'bg-pink-500',
  lessonTitle: '¡El Gran Examen-Juego!',
  lessonText: 'Vas a poner a prueba todo lo que has aprendido. ¡Tú puedes, campeona!',
  exercises: [
    ...generateNumerosExercises(5),
    ...generateOperacionesExercises(5),
    ...generateDineroExercises(5),
    ...generateIzquierdaDerechaExercises(3),
    ...generateLogicaExercises(2)
  ].sort(() => Math.random() - 0.5) // Shuffle them
};
