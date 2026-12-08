const product = [
    {
        id: 0,
        image: 'menu/corn_dog.jpg',
        title: 'Corn Dog',
        price: 2500
    },
    {
        id: 1,
        image: 'menu/Cheese_Tteokbokki.jpg',
        title: 'Cheese Tteokbokki',
        price: 3500
    },
    {
        id: 2,
        image: 'menu/Kimchi.webp',
        title: 'Kimchi',
        price: 1500
    },
    {
      id: 3,
      image: 'menu/Gimbap.jpg',
      title: 'Gimbap',
      price: 2500
    },
    {
      id: 4,
      image: 'menu/bibimbap1.jpg',
      title: 'Bibimbap',
      price: 1500
    },
    {
      id: 5,
      image: 'menu/cheesy-ramen.jpg',
      title: 'Cheesy Ramyeon',
      price: 3500
    },
    {
      id: 6,
      image: 'menu/Jeon.jpg',
      title: 'Jeon',
      price: 3500
    },
    {
      id: 7,
      image: 'menu/Galbi.jpg',
      title: 'Galbi',
      price: 6000
    },
    {
      id: 8,
      image: 'menu/Samgyeopsal+Thumbnail.jpg',
      title: 'Samgyeopsal',
      price: 5000
    },
    {
      id: 9,
      image: 'menu/Dakgalbi.webp',
      title: 'Dakgalbi',
      price: 5500
    },
    {
      id: 10,
      image: 'menu/Bulgogi.webp',
      title: 'Bulgogi',
      price: 8000
    },
    {
      id: 11,
      image: 'menu/Jjajangmyeon.jpg',
      title: 'Jjajangmyeon',
      price: 5000
    },
    {
      id: 12,
      image: 'menu/namul.jpg',
      title: 'Namul',
      price: 3500
    },
    {
      id: 13,
      image: 'menu/oi-kimchi.jpg',
      title: 'Oi Kimchi',
      price: 3000
    },
    {
      id: 14,
      image: 'menu/kongnamul.jpg',
      title: 'Komg Namul',
      price: 3000
    },
    {
      id: 15,
      image: 'menu/myulchi-bokkeum.jpg',
      title: 'Myulchi Bokkeum',
      price: 3000
    },
    {
      id: 16,
      image: 'menu/Tteokbokki.jpg',
      title: 'Tteokbokki',
      price: 5000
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
  
  