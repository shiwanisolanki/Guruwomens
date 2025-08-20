import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import EditUser from './components/EditUser';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <UserForm/>
    <UserList/>
    <EditUser/>
  </React.StrictMode>
);


reportWebVitals();
