import React, { useEffect, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Heading,
  HStack,
  Icon,
  Image,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { LuArrowLeft, LuCalendar, LuClock, LuUser } from 'react-icons/lu';
import { ArticleCard, ErrorState, LoadingSkeleton, SEOHead } from '../../components';
import { getDepartmentImage } from '../../components/MedicalIcon';
import { ContentService } from '../../services/content.service';

const BlogDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadArticle = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await ContentService.getArticleBySlug(slug);
        setArticle(res.data);
      } catch (err) {
        setError(err?.response?.data?.error || 'Article not found.');
      } finally {
        setLoading(false);
      }
    };
    loadArticle();
  }, [slug]);

  if (loading) {
    return (
      <Container maxW="960px" py="40px" px={{ base: '16px', md: '24px' }}>
        <LoadingSkeleton count={1} columns={{ base: 1 }} />
      </Container>
    );
  }

  if (error || !article) {
    return (
      <Container maxW="960px" py="48px" px={{ base: '16px', md: '24px' }}>
        <ErrorState title="Article Not Found" message={error} onRetry={() => navigate('/blog')} />
      </Container>
    );
  }

  const imageSrc = article.featuredImage || getDepartmentImage(article.category);

  return (
    <Box py={{ base: '32px', md: '48px' }}>
      <SEOHead title={article.title} description={article.summary} />
      <Container maxW="960px" px={{ base: '16px', md: '24px' }}>
        <Button
          variant="ghost"
          color="#174B87"
          leftIcon={<LuArrowLeft />}
          mb="20px"
          onClick={() => navigate('/blog')}
        >
          Back to Health Blog
        </Button>

        <Box bg="#FFFFFF" border="1px solid #E2E8F0" borderRadius="12px" overflow="hidden" mb="40px">
          <Image src={imageSrc} alt={article.title} w="100%" maxH="360px" objectFit="cover" />

          <Box p={{ base: '22px', md: '36px' }}>
            <Badge bg="#EEF4FB" color="#174B87" px="10px" py="4px" borderRadius="6px" mb="12px">
              {article.category}
            </Badge>

            <Heading as="h1" fontSize={{ base: '26px', md: '34px' }} fontWeight="800" color="#102B50" lineHeight="1.25" mb="14px">
              {article.title}
            </Heading>

            <HStack spacing="18px" flexWrap="wrap" fontSize="13px" color="#64748B" mb="24px">
              <HStack spacing="6px">
                <Icon as={LuUser} color="#079BA5" />
                <Text fontWeight="600" color="#172B3D">{article.authorName}</Text>
              </HStack>
              <HStack spacing="6px">
                <Icon as={LuCalendar} color="#079BA5" />
                <Text>{moment(article.publishedAt).format('MMMM D, YYYY')}</Text>
              </HStack>
              <HStack spacing="6px">
                <Icon as={LuClock} color="#079BA5" />
                <Text>{article.readTimeMinutes || 4} min read</Text>
              </HStack>
            </HStack>

            <Divider borderColor="#E2E8F0" mb="24px" />

            <VStack align="stretch" spacing="16px" fontSize="16px" color="#172B3D" lineHeight="1.8">
              {String(article.content || '')
                .split('\n\n')
                .map((para, idx) => (
                  <Text key={idx}>{para}</Text>
                ))}
            </VStack>
          </Box>
        </Box>

        {article.relatedArticles?.length > 0 && (
          <Box>
            <Heading as="h2" fontSize="22px" fontWeight="800" color="#102B50" mb="18px">
              Related Health Articles
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing="20px">
              {article.relatedArticles.map((rel) => (
                <ArticleCard key={rel._id || rel.slug} article={rel} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default BlogDetails;
