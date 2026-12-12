import {createRoot} from 'react-dom/client';
import AnalyticsChoice from './components/AnalyticsChoice';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<><App /><AnalyticsChoice/></>);
