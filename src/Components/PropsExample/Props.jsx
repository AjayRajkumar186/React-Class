import Card1 from './Card1';

const Props=()=> {
  const cards = [
    {
      title: "First Bike",
      description: "Yamaha R15 V3",
      image: "public/R15 v3.jpg",
      price: 188006
    },
    {
      title: "Second Bike",
      description: "TVS RTX 300",
      image: 'public/RR 310.png',
      price: 301660
    },
    {
      title: "Third Bike",
      description: "Aprila rs 457",
      image: 'public/rs457.jpg',
      price: 540333
    },
    {
      title: "Fourth Bike",
      description: "Benelli 600i",
      image: 'public/Bene.jpg',
      price: 804006
    },
    {
      title: "Fifth Bike",
      description: "Triumph St RS 765",
      image: 'public/trimp1.jpg',
      price: 1438185
    },
    {
      title: "Sixth Bike",
      description: "Kawashiki z900",
      image: 'public/Z900.jpg',
      price: 1163398
    },
    {
      title: "Seventh Bike",
      description: "Suzuki Hayabusa",
      image: 'public/hayabusa.jpg',
      price: 2088041
    },
    {
      title: "Eighth Bike",
      description: "BMW R 1300 GS",
      image: 'public/bmw1.jpg',
      price: 2612628
    },

  ];

  const totalCost = 9136257;


  return (
    <div>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100px', backgroundColor: 'lightgray', borderBottom: '2px solid gray' }}>
        <h1>DREAM BIKES</h1>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', margin: '10px', padding: '20px', justifyContent: 'space-evenly', backgroundColor: '#2d2b2bff', rowGap: '20px' }}>
        {cards.map((card, index) => (
          <Card1 key={index} card={card} />
        ))
        }

       {/*  <Card1 card={cards[0]} /> */}



      </div>

      <div style={{ textAlign: 'center', marginTop: '20px', padding: '10px', borderTop: '2px solid gray', backgroundColor: 'lightgray', fontSize: '30px' }}>
        <p>Total Cost Of Bikes: ₹ {totalCost.toLocaleString("en-IN")}.00</p>
      </div>
    </div>
  )

}

export default Props;