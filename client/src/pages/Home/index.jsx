import React from 'react';
import { Biography, Departments, Hero, MessageForm } from '../../components';
import heroImage from '../../assets/hero.png';

const   Home = () => {
  return (
    <div>
      <Hero
        titleProps={
          'Welcom to ZeeCare Medical Institute | Your trusted healthcare provider'
        }
        urlProps={heroImage}
      />
      <Biography />
      <Departments />
      <MessageForm />
    </div>
  );
};

export default Home;
