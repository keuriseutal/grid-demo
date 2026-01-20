import {AppRoutes} from 'routes';
import {BrowserRouter as Router} from 'react-router-dom';
import { GridProvider } from "./providers/GridProvider";
import './App.css';

const App = () => {
  return (
    <GridProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </GridProvider>
  );
};

export default App;
