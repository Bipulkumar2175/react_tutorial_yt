import Card from "./components/card";

const App = () =>{
  return(
    <div className="parent">
      <Card user = "bipul" age = {33}/>
      <Card user = "Raju"/>
    </div>
  )
}

export default App;