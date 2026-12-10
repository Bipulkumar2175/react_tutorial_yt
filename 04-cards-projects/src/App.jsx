

const App = ()=>{
  return(
    <div className="parent">

      <div className="card">
        <div className="top">
          <img src="data:image/png;base64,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" alt="" />
          <button>Save</button>
        </div>

      <div className="center">

      </div>

      <div className="botton">

      </div>

      </div>
    </div>
  )
}

export default App;