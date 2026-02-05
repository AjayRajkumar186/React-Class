

function Card({profile} ) {

    console.log(profile);

    const emp ={
        id: profile.empid,
        role: profile.Role,
        loc: profile.location,
        img: profile.image
    }

    return (

        <div style={{

            border: '2px solid blue',

            padding: "20px",

            margin: "20px",

        }}>

            <h1>{emp.id || profile.id}</h1>

            <h2>{emp.loc || profile.loc}</h2>

            <h3>{emp.role || profile.role}</h3>

            <img src={emp.img || profile.img} />

 

        </div>

    );

 

}

export default Card;