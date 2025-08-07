import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Container, Heading, Text, Grid, Card, Button, theme } from '../styles/GlobalStyles';
import { ContentListItem, contentAPI } from '../services/api';
import ContentCard from '../components/ContentCard';
import { Link } from 'react-router-dom';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: ${theme.spacing.xxl} 0;
  text-align: center;
  margin-bottom: ${theme.spacing.xxl};
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
`;

const Section = styled.section`
  margin-bottom: ${theme.spacing.xxl};
`;

const SectionHeader = styled.div`
  margin-bottom: ${theme.spacing.xl};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing.xxl};
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxl};
  color: ${theme.colors.error};
`;

const Home: React.FC = () => {
  const [featuredContent, setFeaturedContent] = useState<ContentListItem[]>([]);
  const [allContent, setAllContent] = useState<ContentListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);
        const [featured, all] = await Promise.all([
          contentAPI.getFeaturedContent(),
          contentAPI.getAllContent(),
        ]);
        setFeaturedContent(featured);
        setAllContent(all.slice(0, 12)); // Limit to 12 items for performance
      } catch (err) {
        console.error('Failed to load content:', err);
        setError('Failed to load content. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  if (loading) {
    return (
      <LoadingContainer>
        <Text>Loading content...</Text>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <ErrorContainer>
        <Text>{error}</Text>
      </ErrorContainer>
    );
  }

  return (
    <PageContainer>
      <HeroSection>
        <HeroContent>
          <Heading level={1}>Welcome to StreamHub</Heading>
          <Text size="large" style={{ marginTop: theme.spacing.lg, marginBottom: theme.spacing.xl }}>
            Discover thousands of movies, TV shows, and documentaries. Stream your favorites anytime, anywhere.
          </Text>
          <Button size="large">Start Watching</Button>
        </HeroContent>
      </HeroSection>

      <Container>
        {featuredContent.length > 0 && (
          <Section>
            <SectionHeader>
              <Heading level={2}>Featured Content</Heading>
            </SectionHeader>
            <Grid minWidth="300px">
              {featuredContent.map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </Grid>
          </Section>
        )}

        {allContent.length > 0 && (
          <Section>
            <SectionHeader>
              <Heading level={2}>All Content</Heading>
              <Link to="/search">
                <Button variant="outline">View All</Button>
              </Link>
            </SectionHeader>
            <Grid minWidth="300px">
              {allContent.map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </Grid>
          </Section>
        )}
      </Container>
    </PageContainer>
  );
};

export default Home;