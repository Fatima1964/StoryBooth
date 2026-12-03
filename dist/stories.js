const books = [
  {
    id: "pip", title: "Pip and the Puddle", color: "#157367", tint: "#e0efdb",
    pages: [
      ["I see a puddle.", "Pip, a yellow duckling, looks down at a blue puddle."],
      ["I jump in.", "Pip jumps high above the puddle."],
      ["Splash, splash, splash!", "Water splashes around Pip as he lands."],
      ["I swim with Mom.", "Pip and his mom swim side by side."]
    ],
    question: "Who swims with Pip?",
    options: ["His dad", "His mom", "His friend"], answer: 1,
    feedback: "Yes! Pip swims with his mom.",
    sequence: [{page: 0, label: "See the puddle"}, {page: 1, label: "Jump in"}, {page: 3, label: "Swim with Mom"}]
  },
  {
    id: "sam", title: "Sam’s Little Seed", color: "#b85339", tint: "#fae4cd",
    pages: [
      ["I have a seed.", "Sam holds a brown seed in his hand."],
      ["I plant my seed.", "Sam puts his seed into the soil in a pot."],
      ["I water my seed.", "Sam uses a green watering can to water the pot."],
      ["Look! It grew!", "Sam smiles at two green leaves growing from his pot."]
    ],
    question: "What does Sam pour into the pot?",
    options: ["Milk", "Juice", "Water"], answer: 2,
    feedback: "Yes! Sam gives his seed water.",
    sequence: [{page: 1, label: "Plant the seed"}, {page: 2, label: "Water the seed"}, {page: 3, label: "See the leaves"}]
  },
  {
    id: "luna", title: "Luna’s Red Hat", color: "#786294", tint: "#eee5f3",
    pages: [
      ["I love my hat.", "Luna, a little rabbit, wears a red hat."],
      ["Oh no! My hat!", "The wind carries Luna’s red hat away."],
      ["I see my hat.", "Luna spots her red hat in a green bush."],
      ["I hug my hat.", "Luna hugs her red hat close to her chest."]
    ],
    question: "Where does Luna find her hat?",
    options: ["In a bush", "On a bed", "In a box"], answer: 0,
    feedback: "Yes! Luna finds her red hat in a bush.",
    sequence: [{page: 1, label: "The hat flies off"}, {page: 2, label: "Find the hat"}, {page: 3, label: "Hug the hat"}]
  }
];
