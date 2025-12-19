import Prism from "prismjs";
//import { languages, highlightElement } from "prismjs";
//import loadLanguages from "prismjs/components/index";

import "./style.scss";

Prism.manual = true;

let form = document.getElementById("form")! as HTMLFormElement;
let target = document.getElementById("prettified") as HTMLDivElement;

function onSubmit(event: SubmitEvent) {
	event.preventDefault();
	let inputCode = form.elements.namedItem("code") as HTMLTextAreaElement;
	let codeEL = document.createElement("code");
	codeEL.textContent = inputCode.value;
	codeEL.classList.add("language-javascript");
	let preEl = document.createElement("pre");
	preEl.appendChild(codeEL);
	target.replaceChildren(preEl);
	Prism.highlightElement(codeEL);
}

form.addEventListener("submit", onSubmit);
