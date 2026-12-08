const product = [
    {
        id: 0,
        image: 'menu/mala-xiang-guo.jpg',
        title: 'Mala Xiang Guo',
        price: 5500
    },
    {
        id: 1,
        image: 'menu/Peking-Duck.jpg',
        title: 'Peking Duck',
        price: 4000
    },
    {
        id: 2,
        image: 'menu/Chinese-Fried-Rice.jpg',
        title: 'Chinese Fried Rice',
        price: 3000
    },
    {
        id: 3,
        image: 'menu/Baozi.jpg',
        title: 'Baozi',
        price: 3000
    },
    {
        id: 4,
        image: 'menu/Chinese-pork-burger.jpg',
        title: 'Chinese Pork Burger',
        price: 2500
    },
    {
        id: 5,
        image: 'menu/Jiaozi.jpg',
        title: 'Jiaozi',
        price: 2500
      },
      {
        id: 6,
        image: 'menu/Tao-Suan.jpg',
        title: 'Tao Suan',
        price: 3000
      },
      {
        id: 7,
        image: 'menu/Kung-Pao-Chicken.jpg',
        title: 'Kung Pao Chicken',
        price: 6000
      },
      {
        id: 8,
        image: 'menu/ShrimpChowMein.jpg',
        title: 'Shrimp Chow Mein',
        price: 4500
      },
      {
        id: 9,
        image: 'menu/General-Tsos-Chicken.jpg',
        title: 'General Tso`s Chicken',
        price: 7000
      },
      {
        id: 10,
        image: 'menu/Luohan-Zhai.webp',
        title: 'Luohan Zhai',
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
  
  