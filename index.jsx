import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App4';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import "./index.css"
import { Toaster } from "react-hot-toast";
import  AppContextProvider  from './context/AppContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
        <BrowserRouter>
            <AppContextProvider>
                <Toaster />
                <App />
            </AppContextProvider>
        </BrowserRouter>
  
);

reportWebVitals();
