const product = [
    {
        id: 0,
        image: 'menu/blueberry-fruit-tea.jpg',
        title: 'Blueberry Fruit Tea',
        price: 3000
    },
    {
        id: 1,
        image: 'menu/chocolate-milk-tea.jpg',
        title: 'Chocolate Milk Tea',
        price: 3000
    },
    {
      id: 2,
      image: 'menu/Oreo-smoothie.jpg',
      title: 'Oreo Smoothie',
      price: 3000
    },
    {
      id: 3,
      image: 'menu/Kiwi-ice-jelly.jpg',
      title: 'Kiwi Ice Jelly',
      price: 3500
    },
    {
        id: 4,
        image: 'menu/butterfly-lemonade.webp',
      title: 'Butterfly Lemonade',
      price: 3500
    },
    {
      id: 5,
      image: 'menu/strawberry-smoothtea.webp',
      title: 'Strawberry Smoothtea',
      price: 3500
    },
    {
      id: 6,
      image: 'menu/yuzu-black-tea.webp',
      title: 'YUZU Black Tea',
      price: 3500
    },
    {
      id: 7,
      image: 'menu/ChaThai.jpg',
      title: 'Cha Thai',
      price: 2000
    },
    {
      id: 8,
      image: 'menu/GreenTea.jpg',
      title: 'Green Tea',
      price: 2000
    },
    {
      id: 9,
      image: 'menu/Iced-coffee.jpg',
      title: 'Iced Coffee',
      price: 2500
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
  
  