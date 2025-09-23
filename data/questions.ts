import type { Question } from '../types';

export const ALL_QUESTIONS: Question[] = [
  // O'clock - Reworked for clarity
  { id: 1, time: { hour: 3, minute: 0 }, options: ["It's three o'clock.", "It's half past three.", "It's a quarter to three."], correctAnswerIndex: 0 },
  { id: 2, time: { hour: 9, minute: 0 }, options: ["It's nine o'clock.", "It's a quarter past nine.", "It's half past eight."], correctAnswerIndex: 0 },
  { id: 3, time: { hour: 12, minute: 0 }, options: ["It's twelve o'clock.", "It's twelve fifteen.", "It's half past twelve."], correctAnswerIndex: 0 },
  { id: 4, time: { hour: 7, minute: 0 }, options: ["It's seven o'clock.", "It's a quarter to seven.", "It's seven thirty."], correctAnswerIndex: 0 },
  { id: 5, time: { hour: 1, minute: 0 }, options: ["It's half past one.", "It's one o'clock.", "It's one fifteen."], correctAnswerIndex: 1 },
  { id: 6, time: { hour: 5, minute: 0 }, options: ["It's five fifteen.", "It's five o'clock.", "It's a quarter to six."], correctAnswerIndex: 1 },

  // Half Past - Reworked for clarity
  { id: 7, time: { hour: 4, minute: 30 }, options: ["It's half past four.", "It's four o'clock.", "It's a quarter to five."], correctAnswerIndex: 0 },
  { id: 8, time: { hour: 8, minute: 30 }, options: ["It's eight fifteen.", "It's half past eight.", "It's nine o'clock."], correctAnswerIndex: 1 },
  { id: 9, time: { hour: 11, minute: 30 }, options: ["It's a quarter past eleven.", "It's eleven o'clock.", "It's half past eleven."], correctAnswerIndex: 2 },
  { id: 10, time: { hour: 1, minute: 30 }, options: ["It's half past one.", "It's one o'clock.", "It's two o'clock."], correctAnswerIndex: 0 },
  { id: 11, time: { hour: 6, minute: 30 }, options: ["It's half past five.", "It's six o'clock.", "It's half past six."], correctAnswerIndex: 2 },
  { id: 12, time: { hour: 10, minute: 30 }, options: ["It's ten fifteen.", "It's half past ten.", "It's ten o'clock."], correctAnswerIndex: 1 },

  // Quarter Past
  { id: 13, time: { hour: 2, minute: 15 }, options: ["It's two thirty.", "It's a quarter past two.", "It's a quarter to three."], correctAnswerIndex: 1 },
  { id: 14, time: { hour: 5, minute: 15 }, options: ["It's a quarter past five.", "It's five o'clock.", "It's half past five."], correctAnswerIndex: 0 },
  { id: 15, time: { hour: 10, minute: 15 }, options: ["It's ten o'clock.", "It's ten thirty.", "It's a quarter past ten."], correctAnswerIndex: 2 },
  { id: 16, time: { hour: 7, minute: 15 }, options: ["It's half past seven.", "It's a quarter past seven.", "It's seven o'clock."], correctAnswerIndex: 1 },
  { id: 17, time: { hour: 12, minute: 15 }, options: ["It's a quarter past twelve.", "It's twelve thirty.", "It's a quarter to one."], correctAnswerIndex: 0 },
  { id: 18, time: { hour: 3, minute: 15 }, options: ["It's three o'clock.", "It's a quarter to four.", "It's a quarter past three."], correctAnswerIndex: 2 },
  
  // Quarter To
  { id: 19, time: { hour: 1, minute: 45 }, options: ["It's half past one.", "It's a quarter to two.", "It's one fifteen."], correctAnswerIndex: 1 },
  { id: 20, time: { hour: 6, minute: 45 }, options: ["It's a quarter to seven.", "It's half past six.", "It's six fifteen."], correctAnswerIndex: 0 },
  { id: 21, time: { hour: 9, minute: 45 }, options: ["It's nine fifteen.", "It's half past nine.", "It's a quarter to ten."], correctAnswerIndex: 2 },
  { id: 22, time: { hour: 11, minute: 45 }, options: ["It's a quarter to twelve.", "It's eleven thirty.", "It's twelve o'clock."], correctAnswerIndex: 0 },
  { id: 23, time: { hour: 4, minute: 45 }, options: ["It's half past four.", "It's a quarter to five.", "It's five o'clock."], correctAnswerIndex: 1 },
  { id: 24, time: { hour: 8, minute: 45 }, options: ["It's eight fifteen.", "It's half past eight.", "It's a quarter to nine."], correctAnswerIndex: 2 },
  
  // Mixed with AM/PM - Reworked to be unambiguous and grammatically correct
  { id: 25, time: { hour: 14, minute: 0 }, options: ["It's two p.m.", "It's half past two p.m.", "It's a quarter past two p.m."], correctAnswerIndex: 0 },
  { id: 26, time: { hour: 20, minute: 0 }, options: ["It's eight p.m.", "It's a quarter to eight p.m.", "It's a quarter past eight p.m."], correctAnswerIndex: 0 },
  { id: 27, time: { hour: 15, minute: 30 }, options: ["It's three fifteen p.m.", "It's half past three p.m.", "It's four thirty p.m."], correctAnswerIndex: 1 },
  { id: 28, time: { hour: 2, minute: 30 }, options: ["It's half past two a.m.", "It's a quarter to two a.m.", "It's two a.m."], correctAnswerIndex: 0 },
  { id: 29, time: { hour: 18, minute: 15 }, options: ["It's six thirty p.m.", "It's a quarter past six p.m.", "It's six p.m."], correctAnswerIndex: 1 },
  { id: 30, time: { hour: 22, minute: 45 }, options: ["It's a quarter past ten p.m.", "It's half past ten p.m.", "It's a quarter to eleven p.m."], correctAnswerIndex: 2 }
];
