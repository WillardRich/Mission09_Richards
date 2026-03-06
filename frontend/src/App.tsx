import './App.css'
import teams from "./CollegeBasketballTeams.json"

function Heading() {
  return <h1>Colleges in NCAA Basketball</h1>
}

function TeamCard({school, name, city, state}: {school: string, name: string, city: string, state: string}) {

  return (
    <div className="team-card">
      <h2>{school}</h2>
      <h3>Name: {name}</h3>
      <h3>Location: {city}, {state}</h3>
    </div>
  )
}

function TeamList() {
  return (
    <div className="team-container">
      {teams.teams.map((team, index) => (
        <TeamCard key={index} {...team} />
      ))}
    </div>
  )
}


function App() {


  return (
    <>
      <Heading />
      <TeamList />
    </>
  )
}

export default App
