import React from 'react';
import { Biography, Departments, Hero, MessageForm } from '../../components';
import heroImage from '../../assets/hero.png';
import aboutImage from '../../assets/about.png';
import { Box } from '@chakra-ui/react';

const Home = () => {
  return (
    <Box my='40px' p={{ base: '0px 40px', xl: '0px 100px' }}>
      <Hero
        titleProps={
          'Welcom to ZeeCare Medical center | Your trusted healthcare provider'
        }
        urlProps={heroImage}
      />
      <Biography urlProps={aboutImage} />
      <Departments />
      <MessageForm />
    </Box>
  );
};

export default Home;
