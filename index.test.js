//  **Завдання:**
//     1. Створення проекту: Ініціалізуйте новий проект та налаштуйте середовище для роботи з Jest. 
// Для цього вам знадобиться створити новий каталог для проекту, ініціалізувати npm (`npm init -y`), встановити Jest як залежність розробки (`npm install --save-dev jest`) та додати в `package.json` скрипт для запуску тестів: `"test": "jest"`.
//     2. Тестування функції `ageClassification(num)`:** Ваше завдання полягає у написанні тестів для функції `ageClassification(num)`, яка класифікує вік людини. 
// Тест повинен перевірити коректність роботи функції для всіх вказаних у прикладі діапазонів віку.

// const { describe } = require("yargs")

function ageClassification(num) {
  return num < 0 ? null :
    num <= 24 ? 'Дитинство' :
      num <= 44 ? 'Молодість' :
        num <= 65 ? 'Зрілість' :
          num <= 75 ? 'Старість' :
            num <= 90 ? 'Довголіття' :
              num <= 122 ? 'Рекорд' : null
}

describe('Тестування функції ageClassification', () => {
  test('Повинна повертати null для від\'ємних чисел (-1)', () => {
    expect(ageClassification(-1)).toBe(null)
  })

  test('Повинна коректно класифікувати "Дитинство" (0 - 24)', () => {
    expect(ageClassification(0)).toBe('Дитинство')
    expect(ageClassification(1)).toBe('Дитинство')
    expect(ageClassification(24)).toBe('Дитинство')
  })

  test('Повинна коректно класифікувати "Молодість" (24 - 44)', () => {
    expect(ageClassification(24.01)).toBe('Молодість')
    expect(ageClassification(44)).toBe('Молодість')
  })

  test('Повинна коректно класифікувати "Зрілість" (44 - 65)', () => {
    expect(ageClassification(44.01)).toBe('Зрілість')
    expect(ageClassification(65)).toBe('Зрілість')
  })

  test('Повинна коректно класифікувати "Старість" (65 - 75)', () => {
    expect(ageClassification(65.1)).toBe('Старість')
    expect(ageClassification(75)).toBe('Старість')
  })

  test('Повинна коректно класифікувати "Довголіття" (75 - 90)', () => {
    expect(ageClassification(75.01)).toBe('Довголіття')
    expect(ageClassification(90)).toBe('Довголіття')
  })

  test('Повинна коректно класифікувати "Рекорд" (90+ - 122)', () => {
    expect(ageClassification(90.01)).toBe('Рекорд')
    expect(ageClassification(122)).toBe('Рекорд')
  })

  test('Повинна повертати null для чисел більше 122', () => {
    expect(ageClassification(122.01)).toBe(null)
    expect(ageClassification(150)).toBe(null)
  })
})

console.log('    -1 :', ageClassification(-1)) // -1 : null
console.log('     0 :', ageClassification(0)) // 0 : null
console.log('     1 :', ageClassification(1)) // 1 : Дитинство
console.log('    24 :', ageClassification(24)) // 24 : Дитинство
console.log(' 24.01 :', ageClassification(24.01)) // 24.01 : Молодість
console.log('    44 :', ageClassification(44)) // 44 : Молодість
console.log(' 44.01 :', ageClassification(44.01)) // 44.01 : Зрілість
console.log('    65 :', ageClassification(65)) // 65 : Зрілість
console.log('  65.1 :', ageClassification(65.1)) // 65.1 : Старість
console.log('    75 :', ageClassification(75)) // 75 : Старість
console.log(' 75.01 :', ageClassification(75.01)) // 75.01 : Довголіття
console.log('    90 :', ageClassification(90)) // 90 : Довголіття
console.log(' 90.01 :', ageClassification(90.01)) // 90.01 : Рекорд
console.log('   122 :', ageClassification(122)) // 122 : Рекорд
console.log('122.01 :', ageClassification(122.01)) // 122.01 : null
console.log('   150 :', ageClassification(150)) // 150 : null


// 3. Тестування функції weekFn(cond): Напишіть тести для функції weekFn(cond), що повертає назву дня тижня за заданим числом. 
// Тест повинен переконатися, що функція коректно повертає назви для чисел від 1 до 7, та повертає null для невідповідних значень (наприклад, 9, 1.5, '2').

function weekFn(cond) {
  let str = ''

  switch (cond) {
    case 1:
      str = 'Понеділок'
      break
    case 2:
      str = 'Вівторок'
      break
    case 3:
      str = 'Середа'
      break
    case 4:
      str = 'Четвер'
      break
    case 5:
      str = 'П\'ятниця'
      break
    case 6:
      str = 'Субота'
      break
    case 7:
      str = 'Неділя'
      break
    default:
      str = null
  }

  return str
}

console.log(weekFn(1))   // 'Понеділок'
console.log(weekFn(3))   // 'Середа'
console.log(weekFn(7))   // 'Неділя'
console.log(weekFn(9))   // null
console.log(weekFn(1.5)) // null
console.log(weekFn('2')) // null

describe('Тестування функції weekFn', () => {
  test('Повинна повертати коректну назву дня для 1-7', () => {
    expect(weekFn(1)).toBe('Понеділок')
    expect(weekFn(2)).toBe('Вівторок')
    expect(weekFn(3)).toBe('Середа')
    expect(weekFn(4)).toBe('Четвер')
    expect(weekFn(5)).toBe('П\'ятниця')
    expect(weekFn(6)).toBe('Субота')
    expect(weekFn(7)).toBe('Неділя')
  })

  test('Повинна повертати null для некоректних чисел (9, 0)', () => {
    expect(weekFn(9)).toBe(null)
    expect(weekFn(0)).toBe(null)
  })

  test('Повинна повертати null для дробових чисел (1.5)', () => {
    expect(weekFn(1.5)).toBe(null)
  })

  test('Повинна повертати null для рядків ("2")', () => {
    expect(weekFn('2')).toBe(null)
  })
})