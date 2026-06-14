import { Exercise, ChoiceOption, VisualContent } from './types';

// Helper to shuffle options
const shuffle = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Helper to convert base 10 to text
const numberToText = (num: number): string => {
  const tensWords = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const unitsWords = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const specials: {[key: number]: string} = {
    11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince', 
    16: 'dieciséis', 17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve',
    21: 'veintiuno', 22: 'veintidós', 23: 'veintitrés', 24: 'veinticuatro',
    25: 'veinticinco', 26: 'veintiséis', 27: 'veintisiete', 28: 'veintiocho', 29: 'veintinueve'
  };

  if (num < 10) return unitsWords[num];
  if (num === 10) return 'diez';
  if (num === 20) return 'veinte';
  if (specials[num]) return specials[num];

  const t = Math.floor(num / 10);
  const u = num % 10;
  if (u === 0) return tensWords[t];
  return `${tensWords[t]} y ${unitsWords[u]}`;
};

export const generateNumerosExercises = (count: number = 30): Exercise[] => {
  const exercises: Exercise[] = [];
  
  for (let i = 0; i < count; i++) {
    const type = Math.floor(Math.random() * 4);
    const id = `num_gen_${i}`;

    if (type === 0) {
      // Series
      const start = Math.floor(Math.random() * 80) + 10;
      const opts = shuffle([
        { id: 'correct', label: `${start + 2}` },
        { id: 'wrong1', label: `${start + 3}` },
        { id: 'wrong2', label: `${start + 1}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `¿Qué número falta en esta serie: ${start}, ${start + 1}, __, ${start + 3}?`,
        clue: 'Cuenta hacia adelante...',
        options: opts,
        correctOptionId: 'correct'
      });
    } else if (type === 1) {
      // Base 10
      const t = Math.floor(Math.random() * 8) + 1;
      const u = Math.floor(Math.random() * 9) + 1;
      const val = t * 10 + u;
      const opts = shuffle([
        { id: 'correct', label: `${val}` },
        { id: 'wrong1', label: `${val + 10}` },
        { id: 'wrong2', label: `${t + u}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Tengo ${t} decenas y ${u} unidades. ¿Qué número soy?`,
        questionVisual: { type: 'base10', tens: t, units: u },
        clue: `Recuerda: ${t} decenas son ${t * 10}.`,
        options: opts,
        correctOptionId: 'correct'
      });
    } else if (type === 2) {
      // Number reading
      const val = Math.floor(Math.random() * 70) + 20; // 20-89
      const opts = shuffle([
        { id: 'correct', label: numberToText(val) },
        { id: 'wrong1', label: numberToText(val + 1) },
        { id: 'wrong2', label: numberToText(val > 30 ? val - 10 : val + 10) }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `¿Cómo se lee el número ${val}?`,
        clue: 'Léelo despacio en voz alta.',
        options: opts,
        correctOptionId: 'correct'
      });
    } else {
      // Chart 100
      const val = Math.floor(Math.random() * 60) + 20; // safe bounded
      const opts = shuffle([
        { id: 'correct', label: `${val}` },
        { id: 'wrong1', label: `${val - 10}` },
        { id: 'wrong2', label: `${val + 1}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `¿Qué número falta en este trozo de la tabla del 100?`,
        questionVisual: { type: 'chart100', missing: val, neighbors: { left: val - 1, right: val + 1, top: val - 10, bottom: val + 10 } },
        clue: `Fíjate en los vecinos. El de arriba es 10 menos (${val - 10}).`,
        options: opts,
        correctOptionId: 'correct'
      });
    }
  }
  return exercises;
};

export const generateOperacionesExercises = (count: number = 30): Exercise[] => {
  const exercises: Exercise[] = [];
  const emojis = ['🚂', '🌱', '🧳', '👦', '🏖️', '🍎'];
  
  for (let i = 0; i < count; i++) {
    const type = Math.floor(Math.random() * 3);
    const id = `op_gen_${i}`;
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];

    if (type === 0) {
      // Sums ending in 5
      const n1 = (Math.floor(Math.random() * 7) + 1) * 10 + 5; // e.g. 15, 25, 35...
      const n2 = (Math.floor(Math.random() * 4) + 1) * 10 + 5;
      const total = n1 + n2;
      const opts = shuffle([
        { id: 'correct', label: `${total}` },
        { id: 'wrong1', label: `${total - 10}` },
        { id: 'wrong2', label: `${total + 10}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Calcula: ${n1} + ${n2} = ?`,
        clue: 'Suma primero las decenas redondas y luego 5+5 es otra decena.',
        options: opts,
        correctOptionId: 'correct'
      });
    } else if (type === 1) {
      // Word problem sum
      const n1 = Math.floor(Math.random() * 40) + 10;
      const n2 = Math.floor(Math.random() * 30) + 10;
      const total = n1 + n2;
      const opts = shuffle([
        { id: 'correct', label: `${total}` },
        { id: 'wrong1', label: `${total + 2}` },
        { id: 'wrong2', label: `${total - 10}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Si tienes ${n1} ${emoji} y te dan ${n2} ${emoji} más. ¿Cuántos tienes?`,
        clue: `Es una suma: ${n1} + ${n2}`,
        options: opts,
        correctOptionId: 'correct'
      });
    } else {
      // Word problem subtract
      const start = Math.floor(Math.random() * 40) + 30;
      const minus = Math.floor(Math.random() * 20) + 10;
      const end = start - minus;
      const opts = shuffle([
        { id: 'correct', label: `${end}` },
        { id: 'wrong1', label: `${end + 10}` },
        { id: 'wrong2', label: `${end - 2}` }
      ]);
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Había ${start} ${emoji}. Si quitamos ${minus}. ¿Cuántos quedan?`,
        clue: `Es una resta: ${start} - ${minus}`,
        options: opts,
        correctOptionId: 'correct'
      });
    }
  }
  return exercises;
};

// Money helper
const priceToBilletes = (price: number): number[] => {
  let p = price;
  const items: number[] = [];
  while(p >= 20) { items.push(20); p -= 20; }
  while(p >= 10) { items.push(10); p -= 10; }
  while(p >= 5) { items.push(5); p -= 5; }
  while(p >= 2) { items.push(2); p -= 2; }
  while(p >= 1) { items.push(1); p -= 1; }
  return items;
};

export const generateDineroExercises = (count: number = 30): Exercise[] => {
  const exercises: Exercise[] = [];
  const objects = ['☂️ Paraguas', '🕶️ Gafas', '🍦 Helado', '🏖️ Toalla', '🧴 Crema'];
  
  for (let i = 0; i < count; i++) {
    const type = Math.floor(Math.random() * 2);
    const id = `din_gen_${i}`;
    const obj = objects[Math.floor(Math.random() * objects.length)];

    if (type === 0) {
      // Pay Exact
      const price = Math.floor(Math.random() * 40) + 5;
      const correctVisual = priceToBilletes(price);
      const wrong1Visual = priceToBilletes(price > 10 ? price - 5 : price + 5);
      const wrong2Visual = priceToBilletes(price + 2);
      
      const opts = shuffle([
        { id: 'correct', visual: { type: 'money' as const, items: correctVisual } },
        { id: 'wrong1', visual: { type: 'money' as const, items: wrong1Visual } },
        { id: 'wrong2', visual: { type: 'money' as const, items: wrong2Visual } }
      ]);
      
      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `${obj} cuesta ${price}€. ¿Con qué puedes pagar justo?`,
        clue: 'Suma mentalmente los billetes y monedas.',
        options: opts,
        correctOptionId: 'correct'
      });
    } else {
      // Sum two objects
      const p1 = Math.floor(Math.random() * 20) + 5;
      const p2 = Math.floor(Math.random() * 10) + 2;
      const total = p1 + p2;
      
      // Removed redundant label, just show visual money
      const opts = shuffle([
        { id: 'correct', visual: { type: 'money' as const, items: priceToBilletes(total) } },
        { id: 'wrong1', visual: { type: 'money' as const, items: priceToBilletes(total + 1) } },
        { id: 'wrong2', visual: { type: 'money' as const, items: Math.max(1, total - 2) > 0 ? priceToBilletes(Math.max(1, total - 2)) : [1] } }
      ]);

      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Compras un regalo por ${p1}€ y otro por ${p2}€. ¿Cuánto gastas en total?`,
        clue: `Suma ${p1} + ${p2}.`,
        options: opts,
        correctOptionId: 'correct'
      });
    }
  }
  return exercises;
};

export const generateIzquierdaDerechaExercises = (count: number = 30): Exercise[] => {
  const exercises: Exercise[] = [];
  
  for (let i = 0; i < count; i++) {
    const isFront = Math.random() > 0.5;
    const isLeftHand = Math.random() > 0.5;
    const id = `izq_gen_${i}`;

    const handText = isLeftHand ? 'Izquierda 👈' : 'Derecha 👉';
    const wrongHandText = isLeftHand ? 'Derecha 👉' : 'Izquierda 👈';

    const opts = shuffle([
       { id: 'correct', label: handText },
       { id: 'wrong', label: wrongHandText }
    ]);

    const postureText = isFront ? 'mirando hacia ti (de frente)' : 'dándote la espalda (de espaldas)';
    const glueText = isFront ? 'Recuerda que si está de frente, es como mirarse en un espejo.' : 'Al estar de espaldas, su lado derecho es el mismo que el tuyo.';

    exercises.push({
      id, type: 'MULTIPLE_CHOICE',
      instruction: `El niño está ${postureText}. ¿Con qué mano sujeta la pelota 🏀?`,
      questionVisual: { type: 'boy-ball', hand: isLeftHand ? 'left' : 'right', direction: isFront ? 'front' : 'back' },
      clue: glueText,
      options: opts,
      correctOptionId: 'correct'
    });
  }
  return exercises;
};

export const generateLogicaExercises = (count: number = 30): Exercise[] => {
  const exercises: Exercise[] = [];
  
  const emojisGroupA = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻'];
  const emojisGroupB = ['🍎', '🍓', '🍌', '🍉', '🍇', '🍒', '🍑'];
  const emojisGroupC = ['🚗', '🚌', '🚜', '🛵', '🚲', '⛴️', '✈️'];

  for (let i = 0; i < count; i++) {
    const type = Math.random() > 0.5 ? 0 : 1;
    const id = `log_gen_${i}`;

    if (type === 0) {
      // Suitcases Series
      const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
      const c1 = colors[Math.floor(Math.random() * colors.length)];
      let c2 = colors[Math.floor(Math.random() * colors.length)];
      while(c1 === c2) c2 = colors[Math.floor(Math.random() * colors.length)];
      
      const opts = shuffle([
        { id: 'correct', visual: { type: 'suitcase' as const, color: c2 } },
        { id: 'wrong1', visual: { type: 'suitcase' as const, color: c1 } },
        { id: 'wrong2', visual: { type: 'suitcase' as const, color: colors.find(c => c !== c1 && c !== c2)! } }
      ]);

      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: `Sigue la serie de maletas. ¿De qué color es la que falta?`,
        questionVisual: { type: 'suitcase-series', colors: [c1, c2, c1, c2, c1, '?'] },
        clue: 'Se repiten los colores, fíjate en el que va justo antes del hueco.',
        options: opts,
        correctOptionId: 'correct'
      });
    } else {
      // Intruso
      const group = Math.floor(Math.random() * 3);
      let list = group === 0 ? [...emojisGroupA] : group === 1 ? [...emojisGroupB] : [...emojisGroupC];
      const otherGroup = group === 0 ? emojisGroupC : emojisGroupA;
      
      list = shuffle(list);
      const selected = list.slice(0, 4);
      const intruder = otherGroup[Math.floor(Math.random() * otherGroup.length)];
      
      const displayList = shuffle([...selected, intruder]);
      
      const opts = shuffle([
        { id: 'correct', label: intruder },
        { id: 'wrong1', label: selected[0] },
        { id: 'wrong2', label: selected[1] }
      ]);

      exercises.push({
        id, type: 'MULTIPLE_CHOICE',
        instruction: 'Busca al intruso. ¿Cuál NO encaja en el grupo?',
        questionVisual: { type: 'emoji', symbol: displayList.join(' '), count: 1 },
        clue: 'Fíjate en qué grupo de cosas son la mayoría (animales, frutas o vehículos).',
        options: opts,
        correctOptionId: 'correct'
      });
    }
  }
  return exercises;
};

export const generateProblemasExercises = (count: number = 30): Exercise[] => {
  // We can reuse Operations generator mostly, but with different texts.
  return generateOperacionesExercises(count).map(e => ({
     ...e,
     id: `prob_gen_${Math.random()}`,
     clue: 'Lee muy despacio las preguntas para entender si debes juntar (sumar) o separar (restar).'
  }));
};
