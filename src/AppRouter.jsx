import React from 'react'
import { Route, Routes } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import AboutPage from './components/AboutPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Register from './components/Register';
import { Toaster } from 'react-hot-toast';
import Login from './components/Login';
import Dashboard from './components/dashboard/Dashboard';
import ShortenUrlPage from './components/ShortenUrlPage';
import ErrorPage from './components/ErrorPage';

const AppRouter = () => {

  const hideHeaderFooter = location.pathname.startsWith("/s");

  return (
    <>
      {!hideHeaderFooter && <Header />}
      <Toaster position='bottom-center' />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/s/:url' element={<ShortenUrlPage />} />
        <Route path='*' element={<ErrorPage />} />
      </Routes>
      { !hideHeaderFooter && <Footer /> }
    </>
  )
}

export default AppRouter;

export const SubDomainRouter = () => {
  return (
    <Routes>
      <Route path='/:url' element={<ShortenUrlPage />} />
    </Routes>
  )
}
