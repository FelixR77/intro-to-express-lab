const express = require('express')

const app = express()

app.listen(3000, () => {
    console.log('Listening on port 3000')
})

// 1. 

app.get('/greetings/:username', (req, res) => {
    res.send(req.params.username)
    console.log(req.params.username)
})

// 2. 


app.get('/roll/:number', (req, res) => {
    const n = Number(req.params.number);
    const randomNumber = Math.floor(Math.random()* (n)); 
    if (Number.isNaN(n)) {
        res.send('You must specify a number')
    } else {
        res.send(`You rolled a ${randomNumber}`)
    }
});

// the Math.floor is alway like this -- 
// Math.floor(calculation to round down)

// no code will execute after the re.send line. For that reason we 
// need to put the if else statements 
// BEFORE the res.send(req.params.number)

3.

  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];


app.get('/collectibles/:index', (req, res) => {
    const routeIndex = (req.params.index);
    const indexNumber = collectibles[routeIndex];
    if (routeIndex === '0') {
        res.send(`So, you want the ${indexNumber.name}? 
        For ${indexNumber.price}, it can be yours!`)
    } else if (routeIndex === '1') {
        res.send(`So, you want the ${indexNumber.name}? 
        For ${indexNumber.price}, it can be yours!`)
    } else if (routeIndex === '2') {
        res.send(`So, you want the ${indexNumber.name}? 
        For ${indexNumber.price}, it can be yours!`)
    } else {
        res.send(`This item is not yet in stock. Check back soon!`)
    }
});
// data collected from URL always comes in as a string. so in the 
// if / else if statements I had to put the numbers around ticks
// to identify the data coming in as a string. 

// 4. 
// URL: http://localhost:3000/shoes?minprice=100&maxprice=500&type=sneaker
// What do I do if the the query parameter reads with a hyphen like
// min-price? JS doesnt pick that up. 

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  
  
  app.get('/shoes/', (req, res) => {
    let filteredShoes = shoes;
    const minPrice = Number(req.query.minprice);
    const maxPrice = Number(req.query.maxprice);
    const type = (req.query.type)
    const minPriceFilter = shoes.filter((shoe) => shoe.price >= minPrice);
    const maxPriceFilter = shoes.filter((shoe) => shoe.price <= maxPrice);
    const typeFilter = shoes.filter((shoe) => shoe.type === type);
    if (maxPrice) {
        filteredShoes = maxPriceFilter
    } if (minPrice) {
        filteredShoes = minPriceFilter
    } if (type) {
        filteredShoes = typeFilter
    } 
    res.send(filteredShoes)
  });
