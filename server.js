const express = require("express");

const app = express();

// app.get("/:urlName", (req, res) => {
//   res.send(`Hello there, general ${req.params.urlName}`);
// });

app.get("/roll/:number", (req, res) => {
  const inputNum = req.params.number;
  // res.send(inputNum)
  if (isNaN(inputNum)) {
    res.send("that is not a number");
  } else {
    const getRandomNum = (max) => {
      return Math.floor(Math.random() * max);
    };
    res.send(`You rolled a ${getRandomNum(inputNum)}`);
  }
  // res.send(`${req.params.number} is the number`)
});

const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

app.get("/collectibles/:inputCollectible", (req, res) => {
  const givenCollectible = req.params.inputCollectible;
  collectibles.forEach((collectible) => {
    if (givenCollectible > collectibles.length) {
      res.send("This item is not in stock yet. Check back soon!");
    } else {
      res.send(
        `so you want the ${collectibles[givenCollectible].name}? For ${collectibles[givenCollectible].price} it can be yours`
      );
    }
  });

  // res.send(req.params.collectiNum)
});

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

app.get("/shoes", (req, res) => {

  const { minPrice, maxPrice, type } = req.query;

  let finalOutput = [...shoes];

  if (minPrice) {
    finalOutput = finalOutput.filter((shoe) => {
      return (shoe.price >= minPrice);
    });
  } if (maxPrice) {
    finalOutput = finalOutput.filter((shoe) => {
      return shoe.price <= maxPrice;
    });
  } if (type) {
    finalOutput = finalOutput.filter((shoe) => {
      return shoe.type === type;
    });
  } else {
    finalOutput = shoes;
  }

  res.send(finalOutput);
});




app.listen(3000, () => {
  console.log("Listening on port 3000");
});
