import React from 'react';
import { Flex, Image, Text } from '@chakra-ui/react';
import '../../index.css';
import vectorImage from '../../assets/Vector.png';

const Hero = ({ titleProps, urlProps, imageProps, vectorProps }) => {
  return (
    <Flex
      gap={{ base: '50px', lg: '0px', xl: '50px' }}
      p={{ base: '0 40px', lg: '0 100px' }}
      flexDir={{ base: 'column', lg: 'row' }}
    >
      <Flex flex='1' flexDir='column' justifyContent='center' gap='50px'>
        <Text
          fontSize={{ base: '32px', lg: '32px', xl: '40px' }}
          fontWeight='900'
          letterSpacing='2px'
        >
          {titleProps}
        </Text>

        <Text
          maxW={{ base: '650px', '2xl': '100%' }}
          color='#111'
          letterSpacing='2px'
          fontSize={{ base: '18px', '2xl': '28px' }}
        >
          ZeeCare Medical Institute is a state-of-the-art facility dedicated to
          providing comprehensive healthcare services with compassion and
          expertise. Our team of skilled professionals is committed to
          delivering personalized care tailored to each patient's needs. At
          ZeeCare, we prioritize your well-being, ensuring a harmonious journey
          towards optimal health and wellness.
        </Text>
      </Flex>

      <Flex
        alignItems='center'
        justifyContent='center'
        flex='1'
        overflowY='hidden'
      >
        <Image
          src={urlProps}
          className='animated-image '
          w={{ base: '225px', md: '280px', xl: '360px', '2xl': '400px' }}
          {...imageProps}
        />

        <Image
          src={vectorImage}
          position='absolute'
          right='0px'
          top={{ base: '820px', md: '372px', lg: '-157px', xl: '-200px' }}
          zIndex='-1'
          {...vectorProps}
        />
      </Flex>
    </Flex>
  );
};

export default Hero;
