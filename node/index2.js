import express from 'express';
const app = express();
app.use(express.json());

const store = {
  inventory: [
    { id: 101, item: "Mechanical Keyboard", price: 100, stock: 5 },
    { id: 102, item: "Wireless Mouse", price: 50, stock: 12 },
    { id: 103, item: "Gaming Monitor", price: 300, stock: 0 }
  ],
  cart: []
};

app.get('/sale', (req, res) => {
  const discountedItems = store.inventory.map(product => {
    //chainging main price again and again 
    // product.price = product.price * 0.9; 
    let discountProduct = {...product, price : product.price * 0.9}
    return discountProduct;
  });
  
  res.json({ message: "10% Flash sale active!", items: discountedItems });
});

app.post('/cart/add', (req, res) => {
  const { itemId } = req.body;
  const product = store.inventory.find(p => p.id === itemId);

  if (!product || product.stock <= 0) {
    return res.status(400).json({ error: "Item unavailable" });
  }

//   //directly provide the reference so cartItem and product points to smae object
//   const cartItem = product; 
//   cartItem.quantity = 1; 
//   store.cart.push(cartItem);

  //use this instead
  const cartItem = store.cart.find(pr => pr.id == itemId); 
  if(!cartItem){
    let item = {...product}
    item.quantity = 1
    store.cart.push(item);
  }
  else{
    cartItem.quantity += 1; 
  }
  res.json({ message: "Added to cart", cart: store.cart });
});

app.get('/cart/total', (req, res) => {
  if (store.cart.length === 0) {
    return res.json({ total: 0 });
  }

//   missing initial accumulator so it take array first item as acc and that is an object
//   const totalPrice = store.cart.reduce((total, item) => {
//     return total + (item.price * item.quantity);
//   });

  //do this indtead
  const totalPrice = store.cart.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  res.json({ totalCartValue: totalPrice });
});

app.delete('/cart/remove/:index', (req, res) => {
  const indexToRemove = parseInt(req.params.index);

  if (indexToRemove < 0 || indexToRemove >= store.cart.length) {
    return res.status(400).json({ error: "Invalid index" });
  }

//   const remainingItems = store.cart.splice(indexToRemove);
//   res.json({ message: "Item removed", currentCart: remainingItems });

  //using filter is much more convinient then splice
  store.cart = store.cart.filter((pr, index) => index !== indexToRemove);
  res.json({ message: "Item removed", currentCart: store.cart });
});


app.listen(3000, () => console.log("Logic arena running on port 3000"));
