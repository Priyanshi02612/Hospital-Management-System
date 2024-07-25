import React from 'react';
import aboutImage from '../../assets/about.png';
import { Box } from '@chakra-ui/react';
import { Biography, Hero } from '../../components';
import contactImage from '../../assets/whoweare.png';

const AboutUs = () => {
  return (
    <Box
      my={{ base: '0px', xl: '40px' }}
      p={{ base: '0px 40px', xl: '0px 100px' }}
    >
      <Hero
        titleProps={'Learn More About Us | ZeeCare Medical Institute'}
        urlProps={aboutImage}
        imageProps={{
          width: { base: '390px !important', xl: '536px !important' },
        }}
        vectorProps={{
          display: 'none',
        }}
      />
      <Biography urlProps={contactImage} />
    </Box>
  );
};

export default AboutUs;
