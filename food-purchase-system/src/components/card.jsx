

const card = (props) => {
  return (
    <div className="parentC">
     <h1>{props.name}</h1>
     <img src={props.link}></img>
     <button>Purchase</button>
    </div>
  )
}

export default card
