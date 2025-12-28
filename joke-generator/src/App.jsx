import React, { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [joke, setJoke] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const getJoke = async() => {
    setLoading(true)
    setError("")
    try {
      const response = await axios.get(`https://official-joke-api.appspot.com/random_joke`)
      const data = response.data
      const fullJoke = `${data.setup} - ${data.punchline}`
      setJoke(fullJoke)
    } catch (error) {
      setError("Joke can't be fetched at the moment. Please try again.")
      setJoke("")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="decorative"></div>
      <div className="decorative"></div>
      
      <div className="container">
        <h1>Joke Generator</h1>
        
        <h3>
          {loading ? (
            <div>
              <div className="loading"></div>
              <div className="loading-text">Loading a hilarious joke...</div>
            </div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : joke ? (
            joke
          ) : (
            "Click the button to get a joke!"
          )}
        </h3>
        
        <button onClick={getJoke} disabled={loading}>
          <span>{loading ? 'Loading...' : 'Get Joke'}</span>
        </button>
      </div>
    </>
  )
}

export default App