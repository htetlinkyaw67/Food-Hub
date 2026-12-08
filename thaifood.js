const product = [
    {
        id: 0,
        image: 'menu/PadKrapow.jpg',
        title: 'PadKrapow',
        price: 3000
    },
    {
        id: 1,
        image: 'menu/Tom_Yum.jpg',
        title: 'Tom Yum',
        price: 3500
    },
    {
      id: 2,
      image: 'menu/SomTam.jpg',
      title: 'Som Tam',
      price: 2000
    },
    {
      id: 3,
      image: 'menu/thaiBasilFriedRice.jpg',
      title: 'Thai Basil Fried Rice',
      price: 2500
    },
    {
      id: 4,
      image: 'menu/PadThai.jpg',
      title: 'Pad Thai',
      price: 2500
    },
    {
      id: 5,
      image: 'menu/KhaoManKai.jpg',
      title: 'Khao Man Kai',
      price: 3000
    },
    {
      id: 6,
      image: 'menu/Kuey-Teow-Soup.jpg',
      title: 'Kuey Teow',
      price: 2000
    },
    {
      id: 7,
      image: 'menu/Mango-Sticky-Rice.jpg',
      title: 'Mango Sticky Rice',
      price: 3500
    },
    {
      id: 8,
      image: 'menu/miang-kham.jpg',
      title: 'Miang Kham',
      price: 3000
    },
    {
      id: 9,
      image: 'menu/Kai-Yang.jpg',
      title: 'Gai Yang',
      price: 5000
    },
    {
      id: 10,
      image: 'menu/Laab-Gai.jpg',
      title: 'Laab Gai',
      price: 4500
    },
    {
      id: 11,
      image: 'menu/Pla-Pao.JPG',
      title: 'Pla Pao',
      price: 5000
    },
    {
      id: 12,
      image: 'menu/khanom_tako.jpg',
      title: 'Khanom Tako',
      price: 4000
    },
    {
      id: 13,
      image: 'menu/khao-soi.jpg',
      title: 'Khao Soi',
      price: 4000
    },
    {
      id: 14,
      image: 'menu/nam-prik-ong.jpg',
      title: 'Nam Prik',
      price: 3000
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
  
  