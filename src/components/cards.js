const amurHunting = new URL('../images/france/1.jpg', import.meta.url);
const womanWithDog = new URL('../images/france/2.jpg', import.meta.url);
const procedure = new URL('../images/france/3.jpg', import.meta.url);
const rose = new URL('../images/france/4.jpg', import.meta.url);
const birdMeal = new URL('../images/france/5.jpg', import.meta.url);
const fishPicture = new URL('../images/france/6.jpg', import.meta.url);


export const cards = [
  {
    imgValue: amurHunting,
    authorValue: 'Марсель Руссо',
    pictureNameValue: 'Охота Амура', 
    fabricValue: 'Холст, масло (50х80)',
    costValue: '14 500 руб'
  },
  {
    imgValue: womanWithDog,
    authorValue: 'Анри Селин',
    pictureNameValue: 'Дама с собачкой', 
    fabricValue: 'Акрил, бумага (50х80)',
    costValue: '16 500 руб'
  },
  {
    imgValue: procedure,
    authorValue: 'Франсуа Дюпон',
    pictureNameValue: 'Процедура', 
    fabricValue: 'Цветная литография (40х60)',
    costValue: '20 000 руб'
  },
  {
    imgValue: rose,
    authorValue: 'Луи Детуш',
    pictureNameValue: 'Роза', 
    fabricValue: 'Бумага, акрил (50х80)',
    costValue: '12 000 руб'
  },
  {
    imgValue: birdMeal,
    authorValue: 'Франсуа Дюпон',
    pictureNameValue: 'Птичья трапеза', 
    fabricValue: 'Цветная литография (40х60)',
    costValue: '22 500 руб'
  },
  {
    imgValue: fishPicture,
    authorValue: 'Пьер Моранж',
    pictureNameValue: 'Пейзаж с рыбой', 
    fabricValue: 'Цветная литография (40х60)',
    costValue: '20 000 руб'
  }
];