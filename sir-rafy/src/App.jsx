import { AddNewTask} from "./AddNewTask"
import{ShowTasks} from "./ShowTask"

function App () {
  return (
    <div
    style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
    >
      <div
      style={{
        width: '600px',
        height: '600px',
        boxShadow: 'opx 0px 5px 0.1px #676767',
        borderRadius: '6px'

      }}
      >
    <AddNewTask/>
    <ShowTasks/>
    </div>
    </div>
  )
}

export default App
