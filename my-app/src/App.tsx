import './App.css'


function App() {
  return (
    <>
      <h1>SMART Goals</h1>
      <h2>Specific</h2>
      <p>List what specific goal you would like to accomplish.</p>
      <textarea name="specific" />
      <h2>Measurable</h2>
      <p>How will you know that your achieved your goal?</p>
      <textarea name="measurable" />
      <h2>Attainable</h2>
      <p>Is your goal realistic? Are there roadblocks that will prevent you from being successful?</p>
      <textarea name="realistic" />
      <h2>Relevant</h2>
      <p>How does this goal help you in with what you are trying to accomplish?</p>
      <textarea name="relevant" />
      <h2>Time-bound</h2>
      <p>By what date and time do you need to reach your goal?</p>
      <input
        type="date"
      />
      <input type="time" /> 
    </>
  )
}

export default App
