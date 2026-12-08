const product = [
    {
        id: 0,
        image: 'menu/ChocolateCake.jpg',
        title: 'Chocolate Cake',
        price: 2500
    },
    {
        id: 1,
        image: 'menu/creams-playful-box.jpg',
        title: 'Cream Playful Box',
        price: 4000
    },
    {
      id: 2,
      image: 'menu/chocolate-cone-ice-cream.jpg',
      title: 'Chocolate Ice-cream',
      price: 2300
    },
    {
      id: 3,
      image: 'menu/STRAWBERRY-CUPCAKES.jpg',
      title: 'Strawberry Cupcake',
      price: 3000
    },
    {
      id: 4,
      image: 'menu/Strawberry_cake.jpg',
      title: 'Strawberry cake',
      price: 2500
    },
    {
      id: 5,
      image: 'menu/macarons.jpg',
      title: 'Macarons Set',
      price: 4500
    },
    {
      id: 6,
      image: 'menu/coconut-pudding.jpg',
      title: 'Coconut Pudding',
      price: 1000
    },
    {
      id: 7,
      image: 'menu/Tub-Tim-Grob.jpg',
      title: 'Tub Tim Grob',
      price: 3000
    },
    {
      id: 8,
      image: 'menu/patbingsu.webp',
      title: 'Patbingsu',
      price: 6000
    },
    {
      id: 9,
      image: 'menu/Tiramisu.jpg',
      title: 'Tiramisu',
      price: 3500
    },
    {
      id: 10,
      image: 'menu/Baklava.webp',
      title: 'Baklava',
      price: 2000
    },
    {
      id: 11,
      image: 'menu/Churros.jpg',
      title: 'Churros',
      price: 5000
    },
    {
      id: 12,
      image: 'menu/Panna-Cotta.jpg',
      title: 'Panna Cotta',
      price: 4500
    },
    {
      id: 13,
      image: 'menu/Creme-Brulee.jpg',
      title: 'Creme Brulee',
      price: 4000
    },
];
  
  const categories = product;
  
  let i = 0;
  document.getElementById('root').innerHTML = categories
    .map((item) => {
      var { image, title, price } = item;
      return (
        `<div class='box'>
            <div class='img-box'>
                <img class='images' src=${image}></img>
            </div>
        <div class='bottom'>
        <p class='title'>${title}</p>
        <h2>${price} MMK</h2></div>` +
        "<button onclick='addtocart(" +
        (i++) +
        ")' class='addbutton'>Add to cart</button>" +
        `</div>
        </div>`
      );
    })
    .join('');
  
  var cart = [];
  
  function addtocart(a) {
    cart.push({ ...categories[a] });
    displaycart();
  }
  
  function removeFromCart(a) {
    cart.splice(a, 1);
    displaycart();
  }
  
  function displaycart() {
    let j = 0;
    let total = 0;
    document.getElementById('count').innerHTML = cart.length;
    if (cart.length == 0) {
      document.getElementById('cartItem').innerHTML = 'Your cart is empty.';
      document.getElementById('total').innerHTML = 0 + ' MMK';
    } else {
      document.getElementById('cartItem').innerHTML = cart
        .map((items) => {
          var { image, title, price } = items;
          total = total + price;
          document.getElementById('total').innerHTML = total + ' MMK';
          return (
            `<div class='cart-item'>
            <div class='row-img'>
                <img class='rowimg' src=${image}>
            </div>
            <p style='font-size:12px;'>${title}</p>
            <h2 style='font-size:15px;margin-top:11px;'>${price} MMK</h2>` +
            "<i class='fa-solid fa-trash' onclick='removeFromCart(" +
            (j++) +
            ")'></i>" +
            `</div>`
          );
        })
        .join('');
    }
  }
  
  