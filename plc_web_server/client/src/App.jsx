import { PlcProvider } from './context/PlcContext'
import MainLayout from './layouts/MainLayout'
import Analog from './pages/Analog'

function App() {
  return (
    <PlcProvider>
      <MainLayout>
        <Analog />
      </MainLayout>
    </PlcProvider>
  )
}

export default App
