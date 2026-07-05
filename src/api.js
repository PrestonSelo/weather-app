const api_key = "S3L6F97DDP55UCF3SQGN6KHS8"; // free key

const getData = async function getData(location) {
	try {
		const response = await fetch(`
			https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=days%2Chours%2Ccurrent%2Calerts&key=${api_key}&contentType=json`);
		const weatherData = await response.json();
		return weatherData; // returns as a promise
	} catch (error) {
		console.log(error);
	}
};

export { getData };
