import Card from "./card.js";
import Mover from "./mover.js";

export default class App {
  constructor() {
    this.formElem = document.getElementById("addCard");
    this.mover = new Mover();

    this.formElem.addEventListener("submit", (event) => {
      event.preventDefault();

      const title = this.formElem.elements.title.value;
      const color = this.formElem.elements.color.value;

      this.addCard("todo", title, color);
      this.formElem.reset();
    });
  }

  addCard(cat, title, color) {
    const catElem = document.getElementById(cat);
    this.mover.stopMoving();
    const card = new Card(title, color);

    card.addToCat(catElem, this.mover);
    return card;
  }
}
