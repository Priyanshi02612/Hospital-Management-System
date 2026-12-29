import React, { useEffect, useState } from 'react';
import { Box, Button, Container, HStack } from '@chakra-ui/react';
import {
  EmptyState,
  ErrorState,
  FAQAccordion,
  LoadingSkeleton,
  SectionHeading,
  SEOHead,
} from '../../components';
import { ContentService } from '../../services/content.service';

const CATEGORIES = ['all', 'Appointments', 'Timings', 'Insurance', 'Cancellations', 'Billing', 'Emergency'];

const FAQPage = () => {
  const [faqs, setFaqs] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFaqs = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await ContentService.getFaqs({ category });
      setFaqs(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load FAQs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, [category]);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Frequently Asked Questions"
        description="Answers to common questions about booking appointments, visiting hours, insurance partners, emergency care, and consultation charges."
      />
      <Container maxW="960px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Help Center"
          title="Frequently Asked Questions"
          subtitle="Clear guidance on hospital policies, online appointments, insurance, and emergency services."
          align="center"
        />

        <HStack spacing="8px" justify="center" flexWrap="wrap" mb="28px">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={category === cat ? 'primaryBlue' : 'glass'}
              onClick={() => setCategory(cat)}
            >
              {cat === 'all' ? 'All Topics' : cat}
            </Button>
          ))}
        </HStack>

        {loading ? (
          <LoadingSkeleton count={4} columns={{ base: 1 }} height="compact" />
        ) : error ? (
          <ErrorState message={error} onRetry={loadFaqs} />
        ) : faqs.length === 0 ? (
          <EmptyState title="No FAQs Found" description="No questions match the selected category." />
        ) : (
          <FAQAccordion faqs={faqs} />
        )}
      </Container>
    </Box>
  );
};

export default FAQPage;
