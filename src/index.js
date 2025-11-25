import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Survey from './pages/Survey';
import Header from './components/Header/index';
import Error from './components/Error/index';
import Results from './pages/Results';
import Freelances from './pages/Freelances';
import Footer from './components/Footer/'
import {ThemeProvider, SurveyProvider} from './utils/context'
import GlobalStyle from './utils/style/GlobalStyle'



const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <ThemeProvider>
      <SurveyProvider>
        <GlobalStyle />
      <Header />
      <Routes>
        <Route path ="/" element={ <Home />}/>

        <Route path ="/survey/:questionNumber" element={ <Survey  />}/>
        <Route path ="/results" element={ <Results />}/>
        <Route path ="/freelances" element={ <Freelances />}/>
        <Route path ="*" element={ <Error />}/>
      </Routes>
      </SurveyProvider>
      <Footer />
      </ThemeProvider>
    </Router>
  </React.StrictMode>,
)


