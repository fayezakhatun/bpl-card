

const Card = ({faaaa}) => {
  
    return (
        <div>
            <div className="card bg-base-300  shadow-sm">
  {/* <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure> */}
  <div className="card-body">
    <h2 className="card-title">{faaaa.name}</h2>
    <p>{faaaa.email}</p>
    <p>{faaaa.username}</p>
    <p>{faaaa.phone}</p>
    <p>ID : {faaaa.id}</p>
    <p> <p>City : {faaaa.address.city}</p> 
     <p>Street : {faaaa.address.street},</p> 
     <p>Suite : {faaaa.address.suite}, </p> 
     </p>
     <p>Name: {faaaa.company.name},
      CatchPhrase: {faaaa.company.catchPhrase},
     </p>
     <p>WebSite : {faaaa.website}</p>

    <div className="card-actions justify-end">
      {/* <button className="btn btn-primary">Buy Now</button> */}
    </div>
  </div>
</div>
        </div>
    );
};

export default Card;