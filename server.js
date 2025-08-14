const express = require('express');
const app = express();

app.use(express.json());


const pets = [
  { id: 1, name: "Google", type: "Dog", image: "pet1.jpg" },
  { id: 2, name: "Mittens", type: "Cat", image: "pet2.jpg" },
  { id: 3, name: "Bella", type: "Dog", image: "pet3.jpg" },
  { id: 4, name: "Pogo", type: "Cat", image: "pet4.jpg" },
  { id: 5, name: "Zuzu", type: "Cat", image: "pet5.jpg" },
  { id: 6, name: "Sunny", type: "Dog", image: "pet6.jpg" },
  { id: 7, name: "Bliss", type: "Dog", image: "pet7.jpg" },
  { id: 8, name: "Sol", type: "Dog", image: "pet8.jpg" },
  { id: 9, name: "Bubbles", type: "Dog", image: "pet9.jpg" }
];


app.get('/pets', (req, res) => {
  res.json({
    status: 200,
    message: "Pets fetched successfully",
    data: pets
  });
});


const details = [
  { 
    id: 1, 
    name: "Google", 
    type: "Dog", 
    age: 9, 
    breed: "Labrador Retriever", 
    fun_fact: "Loves playing fetch and can balance treats on his nose!", 
    image: "pet1.jpg" 
  },
  { 
    id: 2, 
    name: "Mitten", 
    type: "Cat", 
    age: 3, 
    breed: "Shorthair Tabby", 
    fun_fact: "This clever kitty loves playing fetch and can balance treats on his nose.", 
    image: "pet2.jpg" 
  },
  { 
    id: 3, 
    name: "Bella", 
    type: "Dog", 
    age: 6, 
    breed: "English Cocker Spaniel", 
    fun_fact: "Cocker Spaniels were once called “Merry Spaniels” because of their constantly wagging tails and cheerful personalities!", 
    image: "pet3.jpg" 
  },
  { 
    id: 4, 
    name: "Pogo", 
    type: "Cat", 
    age: 7, 
    breed: "Shorthair Tabby", 
    fun_fact: "This clever kitty loves playing fetch and can balance treats on his nose.", 
    image: "pet4.jpg" 
  },
  { 
    id: 5, 
    name: "Zuzu", 
    type: "Cat", 
    age: 7, 
    breed: "Domestic Shorthair Tabby", 
    fun_fact: "This little chatterbox loves to “talk” with dramatic yawns and tiny meows.", 
    image: "pet5.jpg" 
  },
  { 
    id: 6, 
    name: "Sunny", 
    type: "Dog", 
    age: 9, 
    breed: "Golden Retriver", 
    fun_fact: "Sunny doesn't just steal hearts—he delivers flowers too! This gentle pup loves carrying things in his mouth, especially gifts for his favorite humans.", 
    image: "pet6.jpg" 
  },
  { 
    id: 7, 
    name: "Bliss", 
    type: "Dog", 
    age: 1, 
    breed: "Labrador Retriever", 
    fun_fact: "Bliss is a fetch fanatic! She can chase a ball for hours and even balance treats on her nose like a pro—she's playful and talented.", 
    image: "pet7.jpg" 
  },
  { 
    id: 8, 
    name: "Sol", 
    type: "Dog", 
    age: 5, 
    breed: "Golden Retriever", 
    fun_fact: "Sol is a true beach bum at heart—he loves the sound of waves, the feel of sand between his paws, and watching sunsets like a seasoned poet.", 
    image: "pet8.jpg" 
  },
  { 
    id: 9, 
    name: "Bubbles", 
    type: "Dog", 
    age: 4, 
    breed: "Pembroke Welsh Corgi", 
    fun_fact: "Bubbles may be short in stature, but she's big on personality! Corgis were originally bred to herd cattle, so don't be surprised if she tries to herd you around the house—with a wagging tail and a goofy grin.", 
    image: "pet9.jpg" 
  }
];



app.get('/pets/:id', (req, res) => {
  const petId = req.params.id.trim(); 
  const pet = details.find(p => p.id == petId);

  if (!pet) {
    return res.status(404).json({ message: "Pet not found" });
  }
  res.json(pet);
});


app.post('/adopt', (req, res) => {
  const { pet_id, applicant_name, email, reason } = req.body;


  const pet = pets.find(p => p.id === pet_id);
  if (!pet) {
    return res.status(404).json({ message: "Pet not found" });
  }

  
  const adoptionId = Math.floor(1000 + Math.random() * 9000);

  res.json({
    adoption_id: adoptionId,
    status: "pending_review",
    message: "Your adoption request has been received!"
  });
});







app.listen(2000, () => {
    console.log('Server is running on port 2000');
});

