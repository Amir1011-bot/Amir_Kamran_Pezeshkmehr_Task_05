/* The text to use when description is empty */
const NO_DESCRIPTION_TEXT = "(No description)";

export default class Card {
  constructor(title, color) {
    const template = document.querySelector(".template.card");

    this.elem = template.cloneNode(true);
    this.titleElem = this.elem.querySelector(".title");
    this.descriptionElem = this.elem.querySelector(".description");
    this.editDescriptionElem = this.elem.querySelector(".editDescription");
    this.editButtonElem = this.elem.querySelector(".edit");
    this.moveButtonElem = this.elem.querySelector(".startMove");
    this.deleteButtonElem = this.elem.querySelector(".delete");
    this.description = "";
    this.mover = null;

    this.elem.classList.remove("template");
    this.elem.style.backgroundColor = color;
    this.titleElem.textContent = title;
    this.setDescription("");

    this.deleteButtonElem.addEventListener("click", () => {
      if (this.mover !== null) {
        this.mover.stopMoving();
      }

      this.elem.remove();
    });

    this.editButtonElem.addEventListener("click", () => {
      this.startEditingDescription();
    });

    this.moveButtonElem.addEventListener("click", () => {
      if (this.mover !== null) {
        this.mover.startMoving(this.elem);
      }
    });

    this.editDescriptionElem.addEventListener("blur", () => {
      this.finishEditingDescription();
    });
  }

  addToCat(catElem, mover) {
    this.mover = mover;
    catElem.appendChild(this.elem);
  }

  setDescription(text) {
    this.description = text;
    this.descriptionElem.textContent = text || NO_DESCRIPTION_TEXT;
  }

  startEditingDescription() {
    this.editDescriptionElem.value = this.description;
    this.descriptionElem.classList.add("hidden");
    this.editDescriptionElem.classList.remove("hidden");
    this.editDescriptionElem.focus();
    this.editDescriptionElem.select();
  }

  finishEditingDescription() {
    this.setDescription(this.editDescriptionElem.value);
    this.editDescriptionElem.classList.add("hidden");
    this.descriptionElem.classList.remove("hidden");
  }
}
