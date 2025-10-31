import data1 from '../assets/datajson.json'
export default function Data(){
    return(
       <>
       {
        data1.products.map((item)=>(
        <div>
            <p>product name {item.name}</p>
            <p>price{item.price}</p>
        </div>
       ))
       }
       </>
    )
}