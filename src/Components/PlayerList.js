import players from "../players"
import Player from "./Player"
//  [
//   { name: "Lucas Moreno", team: "FC Lyonnais", nationality: "French", jerseyNumber: "10", age: "27", image: "https://randomuser.me/api/portraits/men/10.jpg" },
//   { name: "Ahmed Salah", team: "Cairo United", nationality: "Egyptian", jerseyNumber: "7", age: "25", image: "https://randomuser.me/api/portraits/men/15.jpg" },
//   { name: "Diego Ramires", team: "Rio Strikers", nationality: "Brazilian", jerseyNumber: "11", age: "23", image: "https://randomuser.me/api/portraits/men/20.jpg" },
//   { name: "Marco Bianchi", team: "Torino FC", nationality: "Italian", jerseyNumber: "8", age: "29", image: "https://randomuser.me/api/portraits/men/25.jpg" },
// ];
const PlayerList=()=>{
    return(
        <div>
            {
                players.map((el,i,t)=>    <Player el={el}/> )
            }
        </div>
    )
}

export default PlayerList