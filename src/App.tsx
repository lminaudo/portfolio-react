import {BrowserRouter as Router} from 'react-router-dom';
import Layout from './components/Layout';
import ScrollWhenChangingPages from "./components/ScollWhenChangingPages.tsx";

function App() {
    return (
        <Router>
            <ScrollWhenChangingPages/>
            <Layout/>
        </Router>
    );
}

export default App
