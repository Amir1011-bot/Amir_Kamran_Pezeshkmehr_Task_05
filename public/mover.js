/* Text to add to the move here button */
const MOVE_HERE_TEXT = "\u2014 Move here \u2014";

export default class Mover {
  constructor() {
    this.cardElem = null;
    this.handleMoveHereClick = this.handleMoveHereClick.bind(this);
  }

  startMoving(card) {
    this.stopMoving();
    this.cardElem = card;
    this.cardElem.classList.add("moving");

    document.querySelectorAll(".cat").forEach((catElem) => {
      const insertAfterElems = catElem.querySelectorAll(".catTitle, .card");

      insertAfterElems.forEach((elem) => {
        const buttonElem = document.createElement("button");
        buttonElem.classList.add("moveHere");
        buttonElem.type = "button";
        buttonElem.textContent = MOVE_HERE_TEXT;
        buttonElem.addEventListener("click", this.handleMoveHereClick);
        elem.after(buttonElem);
      });
    });
  }

  stopMoving() {
    if (this.cardElem !== null) {
      this.cardElem.classList.remove("moving");
      this.cardElem = null;
    }

    document.querySelectorAll(".moveHere").forEach((buttonElem) => {
      buttonElem.remove();
    });
  }

  handleMoveHereClick(event) {
    event.currentTarget.after(this.cardElem);
    this.stopMoving();
  }
}
