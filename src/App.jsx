import { useState } from "react";
import './App.css'
const zombieFighters1=
 [
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Survivor',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Scavenger',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Shadow',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tracker',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sharpshooter',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Medic',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Engineer',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Brawler',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Infiltrator',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leader',
  },
]



function App() {
 const [team,setTeam]=useState([])
 const [money,setMoney]=useState(100)
 const[zombieFighters,setZombieFighters]=useState(zombieFighters1)

 const totalStrength =team.reduce((total,item)=>{
  return total+item.strength
 },0)
 
  const totalAgility  =team.reduce((total,item)=>{
  return total+item.agility 
 },0)
 
 
function handleAddFighter(oneZombieFighters){
  const filteredzombie=zombieFighters.filter((ZombieFighters)=>{
  return ZombieFighters.id !== oneZombieFighters.id
})
if(money>=oneZombieFighters.price){
setTeam([...team, oneZombieFighters])

setZombieFighters(filteredzombie)
setMoney(money - oneZombieFighters.price)
}
else{
 console.log("Not enough money") 
 alert("Not enough money") 
}


}

function handleRemoveFighter(fighter){
const filteam=team.filter((theTeam)=>{
  return theTeam.id !== fighter.id
})
setMoney(money + fighter.price)

setTeam(filteam)

setZombieFighters([...zombieFighters ,fighter])

}

 
  return (
    <>
          <h1>zombie Fighters</h1>
          <h2>money: {money}</h2>
          <h3>Total Team Strength: {totalStrength}</h3>
          <h3>Total Team Agility: {totalAgility}</h3>
          <h2> Team:</h2>
          <ul>
             {team.length === 0 ? (
               <li> Pick some team members!</li>) : (team.map((myTeam) => (
                <li key={myTeam.id}> 
                <img src={myTeam.img} alt={myTeam.name}></img>
                <p>Name: {myTeam.name}</p>
                <p>Price: {myTeam.price}</p>
                <p>Strength {myTeam.strength}</p>
                <p>Agility:{myTeam.agility}</p>
                <button onClick={() => handleRemoveFighter(myTeam)}> Remove </button>
              </li>
            ))
          )}
        </ul>
        <h2>Available Fighters</h2>
         <ul>
         { zombieFighters.map((oneZombieFighters)=>{

        return(
        
        <li  key={oneZombieFighters.id} >    
          <img src={oneZombieFighters.img} alt={oneZombieFighters.name} />
          <h3>{oneZombieFighters.name}</h3>
          <p>Price: {oneZombieFighters.price}</p>
          <p>Strength: {oneZombieFighters.strength}</p>
          <p>Agility: {oneZombieFighters.agility}</p>
          <button onClick={() => handleAddFighter(oneZombieFighters)}> Add </button>
        </li>
         ) } ) } 
          </ul> 

    </>
  )

}

export default App
