import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Container, Heading, Text, Grid, theme } from '../styles/GlobalStyles';
import { ContentListItem, contentAPI } from '../services/api';
import ContentCard from '../components/ContentCard';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<ContentListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const favoritesData = await contentAPI.getFavorites();
        setFavorites(favoritesData);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <Container>
          <Text>Loading favorites...</Text>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container>
        <Heading level={2} style={{ marginBottom: theme.spacing.xl }}>
          My Favorites
        </Heading>
        
        {favorites.length > 0 ? (
          <Grid minWidth="300px">
            {favorites.map((content) => (
              <ContentCard key={content.id} content={content} />
            ))}
          </Grid>
        ) : (
          <Text color="secondary">
            You haven't added any favorites yet. Start browsing to add content to your favorites!
          </Text>
        )}
      </Container>
    </PageContainer>
  );
};

export default Favorites;