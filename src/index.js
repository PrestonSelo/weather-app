import "./styles.css";
import { getData } from "./api.js";
import { createApp } from "./ui.js";

const locationInput = document.querySelector("#location");
const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
	e.preventDefault();
	const location = locationInput.value;

	const data = await getData(location); //resolves to a json

	createApp(data);
});

// getData("toronto").then((res) => console.log(res));
