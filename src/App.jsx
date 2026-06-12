import { useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import MainPage from './components/MainPage'

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="app-container">
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <MainPage />
      )}
    </div>
  )
}

export default App
