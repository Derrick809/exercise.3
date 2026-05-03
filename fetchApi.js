const quoteAPI = "https://zenquotes.io/api/random";

console.log("Fetching Data....");

fetch(quoteAPI).then(response => {
    return response.json();
}).then(data => {
    const test = data [0];
    quote = data[0]['q'] + " -" + data[0]['a'];
    console.log(data);
}).catch(error => {
    console.error("Error fetching data:", error);
});

console.log("Done fetching data");