const books = [
  {
    id: "sam-pet", title: "Sam Has a Pet", color: "#157367", tint: "#e0efdb",
    pages: [
      ["Sam has a pet.", "Sam holds his ginger-and-white kitten. Two other boys, three girls, and Dad gather around them."],
      ["The pet is a cat.", "The little ginger cat peeks out of Sam’s arms."],
      ["The cat is on the mat.", "The cat sits in the middle of a teal and cream mat."],
      ["Look at Dad.", "Three children look at Dad as he holds a tangle of yarn."],
      ["I am mad.", "Dad frowns and holds the tangled yarn.", "Dad"],
      ["Come, Dad!", "Sam calls Dad over to see the cat on the mat.", "Sam"],
      ["I can pet the cat!", "Sam kneels and gently strokes the cat’s back.", "Sam"],
      ["I can see and I like the cat.", "Dad crouches beside Sam and holds his hand out to the cat.", "Dad"],
      ["Dad is happy!", "Dad smiles with the cat in his arms and the six children around him."]
    ],
    question: "Where does the cat sit?",
    options: ["On the bed", "On the mat", "In a box"], answer: 1,
    feedback: "Yes! The cat sits on the mat.",
    sequence: [{page: 2, label: "The cat is on the mat."}, {page: 4, label: "Dad is mad."}, {page: 8, label: "Dad is happy!"}]
  },
  {
    id: "hats", title: "The Hats", color: "#225c88", tint: "#e2edf6",
    pages: [
      ["Sam has a hat.", "Sam tips his blue hat. Noor stands nearby in a straw hat with a red ribbon."],
      ["Noor has a hat.", "Noor shows Sam the red ribbon on her yellow straw hat."],
      ["The hats!", "A gust lifts both hats into the air. Sam and Noor reach for them."],
      ["Sam has Noor’s hat!", "Sam catches Noor’s yellow straw hat and wears it on his curls."],
      ["Noor has Sam’s hat!", "Noor wears Sam’s blue hat above her two braids."],
      ["They like the hats!", "Sam and Noor grin at each other, each wearing the other’s hat."]
    ],
    question: "Sam has Noor’s hat. Noor has …",
    options: ["Dad’s hat", "the mat", "Sam’s hat"], answer: 2,
    feedback: "Noor has Sam’s hat!",
    sequence: [{page: 0, label: "Sam has a hat."}, {page: 2, label: "The hats!"}, {page: 5, label: "They like the hats!"}]
  },
  {
    id: "ted", title: "Ted Sat!", color: "#98522e", tint: "#f7e7cf",
    pages: [
      ["I am Noor.", "Noor points to herself beside Ted, her floppy-eared puppy.", "Noor"],
      ["Ted is at the mat.", "Ted waits at the edge of the checkered mat by the kitchen door."],
      ["Come, Ted!", "Noor beckons to Ted, who trots toward her.", "Noor"],
      ["Ted sat!", "Ted sits up on his haunches in front of Noor."],
      ["Can I, Dad?", "Noor asks Dad for a turn feeding Ted. Dad holds the puppy’s blue bowl.", "Noor"],
      ["Noor fed Ted.", "Noor lowers the blue bowl so Ted can eat his food."],
      ["They are a mess!", "Ted licks Noor’s cheek. They both have little spots of dog food on their faces."]
    ],
    question: "Noor fed …",
    options: ["Ted", "Dad", "Sam"], answer: 0,
    feedback: "Noor fed Ted!",
    sequence: [{page: 1, label: "Ted is at the mat."}, {page: 3, label: "Ted sat!"}, {page: 6, label: "They are a mess!"}]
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
