import React from 'react';
import {Routes, Route} from 'react-router-dom';
import Home from './pages/Home.jsx';
import ShowBook from './pages/ShowBook.jsx';
import EditBook from './pages/EditBook.jsx';
import CreateBooks from './pages/CreateBook.jsx';
import DeleteBooks from './pages/DeleteBooks.jsx';

const App = () => {
  return (
   <Routes>
    <Route path='/' element={<Home />} />
     <Route path='/books/create' element={<CreateBooks />} />
      <Route path='/books/details/:id' element={<ShowBook />} />
     <Route path='/books/edit/:id' element={<EditBook/>} />
     <Route path='/books/delete/:id' element={<DeleteBooks />} />
    </Routes>
      )
}

export default App;