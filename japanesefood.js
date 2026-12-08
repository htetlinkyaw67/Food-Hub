const product = [
    {
        id: 0,
        image: 'menu/Bento.jpg',
        title: 'Bento Box',
        price: 6500
    },
    {
        id: 1,
        image: 'menu/JapaneseSushi.jpg',
        title: 'Sushi',
        price: 4000
    },
    {
      id: 2,
      image: 'menu/Gyudon.jpg',
      title: 'Gyudon',
      price: 2000
    },
    {
      id: 3,
      image: 'menu/Karaage.jpg',
      title: 'Karaage',
      price: 3500
    },
    {
      id: 4,
      image: 'menu/mochi.jpg',
      title: 'Mochi',
      price: 2500
    },
    {
      id: 5,
      image: 'menu/Japanese-rice-omelet.jpg',
      title: 'Japanese Rice Omelet',
      price: 3000
    },
    {
      id: 6,
      image: 'menu/sashimi.jpg',
      title: 'Sashimi',
      price: 5000
    },
    {
      id: 7,
      image: 'menu/Shrimp-Tempura.png',
      title: 'Shrimp Tempura',
      price: 4000
    },
    {
      id: 8,
      image: 'menu/Buldak-Ramen.jpg',
      title: 'Buldak Ramen',
      price: 8000
    },
    {
      id: 9,
      image: 'menu/teriyaki-tofu.jpg',
      title: 'Teriyaki Tofu',
      price: 5000
    },
    {
      id: 10,
      image: 'menu/Niku-Udon.jpg',
      title: 'Niku Udon',
      price: 8000
    },
    {
      id: 11,
      image: 'menu/yakitori.jpg',
      title: 'Yakitori',
      price: 10000
    },
    {
      id: 12,
      image: 'menu/Okonomiyaki.jpg',
      title: 'Okonomiyaki',
      price: 8000
    },
    {
      id: 13,
      image: 'menu/gyoza.jpg',
      title: 'Gyoza',
      price: 6000
    },
    {
      id: 14,
      image: 'menu/Donburi.jpg',
      title: 'Donburi',
      price: 6000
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
  
  