// Charge les variables d'environnement
require('dotenv').config();

// Importe Mongoose
const mongoose = require('mongoose');

// Importe ton modèle
const Person = require('./models/Person');

// Connexion à MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connexion réussie à MongoDB Atlas");

    // Exemple d'utilisation : création d'une personne
    const newPerson = new Person({
      name: "Alice",
      age: 30,
      favoriteFoods: ["Pizza", "Sushi"]
    });

    // Sauvegarde dans la base
    await newPerson.save();
    console.log("👤 Nouvelle personne enregistrée :", newPerson);

    // Fermer la connexion proprement après l'opération
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion :", err);
  });
