const product = [
    {
        id: 0,
        image: 'menu/LaphetThoke.jpg',
        title: 'Laphet Thoke',
        price: 2000
    },
    {
      id: 1,
      image: 'menu/mohinga1.jpg',
      title: 'Moohinga',
      price: 1000
    },
    {
      id: 2,
      image: 'menu/Ohn_No_Khauk_Swe.jpg',
      title: 'Ohn No Khauk Swe',
      price: 1500
    },
    {
      id: 3,
      image: 'menu/Shan_Noodle.jpg',
      title: 'Shan Noodle',
      price: 2500
    },
    {
      id: 4,
      image: 'menu/burmese-pancake.jpg',
      title: 'Burmese Pancake',
      price: 1500
    },
    {
      id: 5,
      image: 'menu/buutikyaw.jpg',
      title: 'Bu Thee Kyaw',
      price: 2000
    },
    {
      id: 6,
      image: 'menu/Mont-Lin-Ma-Yar.jpg',
      title: 'Mont Lin Ma Yar',
      price: 3000
    },
    {
      id: 7,
      image: 'menu/Lahpet-htamin.jpg',
      title: 'Lahpet Htamin',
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
  
  