import { Project } from './Project.js';

class EngineeringProject extends Project {
    #hasTechnicalDrawings;

    constructor(name = "Инженерный проект", budget = 50000, isCompleted = false, hasTechnicalDrawings = false) {
        super(name, budget, isCompleted);
        this.#hasTechnicalDrawings = hasTechnicalDrawings;
    }

    get hasTechnicalDrawings() {
        return this.#hasTechnicalDrawings;
    }

    set hasTechnicalDrawings(hasTechnicalDrawings) {
        this.#hasTechnicalDrawings = hasTechnicalDrawings;
    }

    show() {
        console.log("Инженерный проект:");
        console.log("Название: " + this.name);
        console.log("Бюджет: " + this.budget + " руб.");
        console.log("Завершен: " + (this.isCompleted ? "Да" : "Нет"));
        console.log("Технические чертежи: " + (this.#hasTechnicalDrawings ? "Да" : "Нет"));
    }

    delete() {
        this.#hasTechnicalDrawings = false;
        super.delete();
    }

    copy() {
        return this;
    }

    static clone(project) {
        return new EngineeringProject(
            project.name, 
            project.budget, 
            project.isCompleted, 
            project.hasTechnicalDrawings
        );
    }
}

export { EngineeringProject };