import { Box, Flex, Image, Text } from '@chakra-ui/react';
import React from 'react';
import '../../index.css';

const Biography = ({ urlProps }) => {
  return (
    <Flex
      mb={{ base: '40px', lg: '20px' }}
      flexDir={{ base: 'column-reverse', xl: 'row' }}
      alignItems='center'
    >
      <Box flex='1'>
        <Image
          src={urlProps}
          className='animated-image'
          w={{ base: '500px', xl: 'auto' }}
        />
      </Box>

      <Flex
        flex='1'
        flexDir='column'
        gap='8px'
        fontSize={{ base: '16px', md: '20px' }}
      >
        <Text
          fontSize={{ base: '34px', md: '40px' }}
          fontWeight='900'
          color='#7f8d96'
          textAlign={{ base: 'center', md: 'left' }}
        >
          Biography
        </Text>

        <Text fontWeight='700' letterSpacing='3px' fontSize='24px'>
          Who We Are
        </Text>

        <Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus
          blanditiis sequi aperiam. Debitis fugiat harum ex maxime illo
          consequatur mollitia voluptatem omnis nihil nesciunt beatae esse
          ipsam, sapiente totam aspernatur porro ducimus aperiam nisi. Ex magnam
          voluptatum consectetur reprehenderit fugiat recusandae aut similique
          illum natus velit, praesentium nostrum nesciunt. Deleniti, nesciunt
          laboriosam totam iusto!
        </Text>

        <Text>We are all in 2024!</Text>

        <Text>We are working on a MERN STACK PROJECT.</Text>

        <Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
          assumenda exercitationem accusamus sit repellendus quo optio dolorum
          corporis corrupti. Quas similique vel minima veniam tenetur obcaecati
          atque magni suscipit laboriosam! Veniam vitae minus nihil cupiditate
          natus provident. Ex illum quasi pariatur odit nisi voluptas illo qui
          ipsum mollitia. Libero, assumenda?
        </Text>

        <Text>Lorem ipsum dolor sit amet!</Text>

        <Text>Coding is fun!</Text>
      </Flex>
    </Flex>
  );
};

export default Biography;
