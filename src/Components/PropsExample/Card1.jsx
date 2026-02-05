import React from 'react'

const Card1 = ({card}) => {
  return (
     <div style={{
      border: "2px solid blue",
      margin: ' 10px',
      padding: '10px',
      borderRadius: '5px',
      textAlign: 'center',
      width: '320px',

    }}>


      <div
        style={{
          marginBottom: '15px',
          lineHeight: '45px',
          padding: '5px 10px'
        }}>
        <h1 style={{ color: 'white', fontSize: '3rem' }}>{card.title}</h1>
        <p style={{ color: 'red', fontSize: '24px' }}>{card.description}</p>
      </div>

      <div
        style={{
          width: "250px",
          height: '450px',
          margin: '0 auto'
        }}>
        <img
          style={{
            objectFit: 'cover',
            width: '100%',
            height: '100%',
            borderTopLeftRadius: '999px',
            borderTopRightRadius: '999px'
          }}
          src={card.image}

        />

      </div>
      <h3 style={{ marginTop: '10px', color: 'white' }}>Price: ₹ {card.price?.toLocaleString("en-IN")}</h3>
    </div>
  )
}

export default Card1