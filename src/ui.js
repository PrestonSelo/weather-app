const _createMainInfo = (data) => {
	const today = data.days[0];
	const cityText = data.address;
	const temperatureText = `${today.temp}°F`;
	const conditionText = today.conditions;
	const precipitationText = `${today.precipprob}%`;
	const windSpeedText = `${today.windspeed}Km/h`;

	const mainDate = document.createElement("div");
	mainDate.classList.add("main");
	mainDate.classList.add("date");

	const city = document.createElement("h2");
	city.textContent = cityText;

	const temperature = document.createElement("h3");
	temperature.textContent = temperatureText;

	const condition = document.createElement("p");
	condition.textContent = conditionText;

	const precipitation = document.createElement("p");
	precipitation.textContent = precipitationText;

	const windSpeed = document.createElement("p");
	windSpeed.textContent = windSpeedText;

	mainDate.append(city, temperature, condition, precipitation, windSpeed);

	return mainDate;
};

const _createFutureInfo = (data) => {
	const future = document.createElement("div");
	future.classList.add("future");

	const futureDaysLength = data.days.length;

	for (let i = 0; i < futureDaysLength; i++) {
		const day = data.days[i];
		const dateToProcess = day.datetime;
		const temperatureText = `${day.temp}°F`;
		const precipitationText = `${day.precipprob}%`;
		const windSpeedText = `${day.windspeed}Km/h`;

		const date = document.createElement("div");
		date.classList.add("date");

		const dayOfTheWeek = document.createElement("h2");
		const dateObj = new Date(dateToProcess);
		const dayOfTheWeekText = dateObj.toLocaleDateString("en-US", {
			weekday: "short",
		});
		dayOfTheWeek.textContent = dayOfTheWeekText.slice(0, 3);

		const temperature = document.createElement("h3");
		temperature.textContent = temperatureText;

		const precipitation = document.createElement("p");
		precipitation.textContent = precipitationText;

		const windSpeed = document.createElement("p");
		windSpeed.textContent = windSpeedText;
		date.append(dayOfTheWeek, temperature, precipitation, windSpeed);
		future.appendChild(date);
	}
	return future;
};

const createApp = (data) => {
	const body = document.querySelector("body");
	body.innerHTML = "";
	const app = document.createElement("div");
	app.classList.add("app");

	const mainInfo = _createMainInfo(data);
	const futureInfo = _createFutureInfo(data);

	app.append(mainInfo, futureInfo);
	body.appendChild(app);
};

export { createApp };
