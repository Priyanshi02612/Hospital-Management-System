import React from 'react';
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Text,
} from '@chakra-ui/react';

const FAQAccordion = ({ faqs = [] }) => {
  return (
    <Accordion allowToggle>
      {faqs.map((faq, idx) => (
        <AccordionItem
          key={faq._id || idx}
          border="1px solid #E2E8F0"
          borderRadius="10px"
          bg="#FFFFFF"
          mb="12px"
          overflow="hidden"
        >
          <h3>
            <AccordionButton
              px="20px"
              py="16px"
              _expanded={{ bg: '#EEF4FB', color: '#174B87' }}
              _hover={{ bg: '#F5F8FC' }}
            >
              <Box flex="1" textAlign="left" fontWeight="700" fontSize="15px" color="#172B3D">
                {faq.question}
              </Box>
              <AccordionIcon color="#174B87" />
            </AccordionButton>
          </h3>
          <AccordionPanel px="20px" pb="18px" pt="8px" fontSize="14px" color="#64748B" lineHeight="1.7">
            <Text>{faq.answer}</Text>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default FAQAccordion;
