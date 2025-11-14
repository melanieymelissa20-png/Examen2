import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Auth0Provider } from '@auth0/auth0-react';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <Auth0Provider
    domain="dev-k6i2nys05r3gy4i8.us.auth0.com"
    clientId="JakR3DVbwzWXw5YNwPpSZQXRRP4iONXs"
    authorizationParams={{
      redirect_uni: window.location.origin
    }}
  >
  <App/>
  </Auth0Provider>,

);

reportWebVitals();
