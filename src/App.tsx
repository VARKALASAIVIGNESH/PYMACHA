import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Lessons from './components/Lessons/Lessons';
import Chatbot from './components/Chatbot/Chatbot';
import Challenges from './components/Challenges/Challenges';
import PlayWithMe from './components/PlayWithMe/PlayWithMe';
import Profile from './components/Profile/Profile';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import RequireAuth from './components/Auth/RequireAuth';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen">
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="lessons" element={<Lessons />} />
                <Route path="chatbot" element={<Chatbot />} />
                <Route path="challenges" element={<Challenges />} />
                <Route path="playwithme" element={<PlayWithMe />} />
                <Route path="profile" element={<RequireAuth><Profile /></RequireAuth>} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;