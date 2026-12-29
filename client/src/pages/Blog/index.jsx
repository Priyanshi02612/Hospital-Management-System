import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  SimpleGrid,
} from '@chakra-ui/react';
import { LuBookOpen, LuSearch } from 'react-icons/lu';
import {
  ArticleCard,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  Pagination,
  SectionHeading,
  SEOHead,
} from '../../components';
import { ContentService } from '../../services/content.service';

const BlogListing = () => {
  const [articles, setArticles] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await ContentService.getArticles({ page, limit: 9, category, search });
      setArticles(res.data || []);
      if (res.meta) setMeta(res.meta);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to load health articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadArticles, 250);
    return () => clearTimeout(timer);
  }, [page, category, search]);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead
        title="Health Blog & Articles"
        description="Read doctor-reviewed medical articles, preventive care guides, and family wellness advice from ZeeCare Medical Center."
      />
      <Container maxW="1280px" px={{ base: '16px', md: '24px' }}>
        <SectionHeading
          eyebrow="Health Library"
          title="Health Articles &amp; Patient Guides"
          subtitle="Evidence-based health tips, symptom awareness, and preventive care guidance from our specialists."
        />

        <HStack
          spacing="14px"
          mb="28px"
          p="16px"
          bg="#FFFFFF"
          border="1px solid #E2E8F0"
          borderRadius="12px"
          flexDir={{ base: 'column', md: 'row' }}
        >
          <InputGroup flex="2">
            <InputLeftElement h="42px">
              <Icon as={LuSearch} color="#64748B" />
            </InputLeftElement>
            <Input
              h="42px"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </InputGroup>

          <Select
            flex="1"
            h="42px"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            aria-label="Filter articles by category"
          >
            <option value="all">All Categories</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Preventive Care">Preventive Care</option>
            <option value="Pediatrics">Pediatrics</option>
            <option value="Neurology">Neurology</option>
          </Select>
        </HStack>

        {loading ? (
          <LoadingSkeleton count={3} columns={{ base: 1, md: 3 }} />
        ) : error ? (
          <ErrorState message={error} onRetry={loadArticles} />
        ) : articles.length === 0 ? (
          <EmptyState
            icon={LuBookOpen}
            title="No Articles Found"
            description="No published health articles match your current filter."
            actionLabel="View All Articles"
            onAction={() => {
              setSearch('');
              setCategory('all');
              setPage(1);
            }}
          />
        ) : (
          <>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing="24px">
              {articles.map((article) => (
                <ArticleCard key={article._id || article.slug} article={article} />
              ))}
            </SimpleGrid>

            <Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} />
          </>
        )}
      </Container>
    </Box>
  );
};

export default BlogListing;
