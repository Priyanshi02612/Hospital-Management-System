import React from 'react';
import { Biography, Departments, Hero, MessageForm } from '../../components';

const Home = () => {
  return (
    <div>
      <Hero />
      <Biography />
      <Departments />
      <MessageForm />
    </div>
  );
};

export default Home;
