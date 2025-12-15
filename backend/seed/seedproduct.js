// Créer des produits de démo au démarrage
async function seedProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    const demoProducts = [
      {
        name: 'Pizza Margherita',
        description: 'Pizza classique avec tomate et mozzarella',
        price: 12.99,
        category: 'Pizzas',
        image:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        stock: 50,
      },
      {
        name: 'Burger Classique',
        description: 'Burger avec viande, fromage et légumes',
        price: 9.99,
        category: 'Burgers',
        image:
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
        stock: 30,
      },
      {
        name: 'Salade César',
        description: 'Salade fraîche avec poulet grillé',
        price: 8.5,
        category: 'Salades',
        image:
          'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        stock: 25,
      },
      {
        name: 'Sushi Mix',
        description: 'Assortiment de sushis variés',
        price: 15.99,
        category: 'Sushis',
        image:
          'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
        stock: 20,
      },
      {
        name: 'Pâtes Carbonara',
        description: 'Pâtes crémeuses à la carbonara',
        price: 11.5,
        category: 'Pâtes',
        image:
          'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
        stock: 40,
      },
      {
        name: 'Tacos Poulet',
        description: 'Tacos au poulet épicé',
        price: 10.99,
        category: 'Tacos',
        image:
          'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
        stock: 35,
      },
    ];

    await Product.insertMany(demoProducts);
    console.log('✅ Produits de démo créés');
  }
}

seedProducts();
