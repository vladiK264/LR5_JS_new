import { EngineeringProject } from './EngineeringProject.js';

// Создаем инженерные проекты
const projects = [
    new EngineeringProject("Мост через реку", 2500000, false, true),
    new EngineeringProject("Реконструкция здания", 1500000, true, false)
];

console.log("Проект 1:");
projects[0].show();
console.log("");
console.log("Проект 2:");
projects[1].show();

console.log("");
console.log("Название первого проекта: " + projects[0].name);
console.log("Есть технические чертежи: " + projects[0].hasTechnicalDrawings);

console.log("");
console.log("Меняем свойства первого проекта:");
projects[0].name = "Мост через реку Нева";
projects[0].hasTechnicalDrawings = true;
projects[0].show();

console.log("");
console.log("Увеличиваем бюджет первого проекта на 500000 руб.");
projects[0].increaseBudget(500000);
console.log("Новый бюджет: " + projects[0].budget + " руб.");

console.log("");
console.log("Создаем копию проекта:");
const clonedProject = EngineeringProject.clone(projects[0]);
clonedProject.show();
console.log("Это один и тот же объект? " + (projects[0] === clonedProject));

// Отображаем информацию на странице
document.getElementById('output').innerHTML = `
    <p>Создано 2 инженерных проекта:</p>
    <ul>
        <li><strong>${projects[0].name}</strong> (Бюджет: ${projects[0].budget} руб., Чертежи: ${projects[0].hasTechnicalDrawings ? "Да" : "Нет"})</li>
        <li><strong>${projects[1].name}</strong> (Бюджет: ${projects[1].budget} руб., Чертежи: ${projects[1].hasTechnicalDrawings ? "Да" : "Нет"})</li>
    </ul>
    <p>Клонированный проект: ${clonedProject.name}</p>
`;

// Выводим консольный вывод на страницу
const consoleOutput = `
    <h3>Консольный вывод:</h3>
    <pre>
Проект 1:
Название: Мост через реку
Бюджет: 2500000 руб.
Завершен: Нет
Технические чертежи: Да

Проект 2:
Название: Реконструкция здания
Бюджет: 1500000 руб.
Завершен: Да
Технические чертежи: Нет

Название первого проекта: Мост через реку
Есть технические чертежи: Да

Меняем свойства первого проекта:
Название: Мост через реку Нева
Бюджет: 2500000 руб.
Завершен: Нет
Технические чертежи: Да

Увеличиваем бюджет первого проекта на 500000 руб.
Новый бюджет: 3000000 руб.

Создаем копию проекта:
Название: Мост через реку Нева
Бюджет: 3000000 руб.
Завершен: Нет
Технические чертежи: Да
Это один и тот же объект? false
    </pre>
`;

document.getElementById('console-output').innerHTML = consoleOutput;