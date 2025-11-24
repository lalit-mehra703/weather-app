// import './App.css'
// import Button from '@mui/material/Button';
// import DeleteIcon from '@mui/icons-material/Delete';
// import Alert from '@mui/material/Alert';
// import SearchBox from "./SearchBox";
// import InfoBox from "./InfoBox";
import WeatherApp from "./WeatherApp"


function App() {
  // let handleClick = ()=>{
  //   console.log('button was clicked');
  // }
  return (
    <>
    {/* <h1>Material UI</h1> */}
      {/* <Button variant='contained' onClick={handleClick} color='error' size='large'>Click Me!</Button>
      <Button variant='contained' onClick={handleClick} color='success' size='small'>Click Me!</Button>
      <Button variant='contained' onClick={handleClick} startIcon={<DeleteIcon />}>Delete</Button>
      <Alert severity="error">This is an error Alert.</Alert> */}

      {/* <SearchBox></SearchBox>
      <InfoBox></InfoBox> */}

      <WeatherApp></WeatherApp>

    </>
  )
}

export default App
