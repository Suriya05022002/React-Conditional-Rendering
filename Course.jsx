
function Course(props)
{
if(props.show==true)
{
 return(
        <div className="card">
        <img src={props.img}/>
    <h2>{props.name}</h2>
    <h2>{props.price}</h2>
    <h2>{props.rating}</h2>
        </div>
    )
}
else{
    return(
    <div className="card">Course not available</div>
    )
}
   
}
export default Course