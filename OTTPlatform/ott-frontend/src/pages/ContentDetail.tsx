import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

import { Container, Heading, Text, Button, Flex, theme } from '../styles/GlobalStyles';
import { Content, contentAPI } from '../services/api';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const VideoContainer = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto ${theme.spacing.xl};
  background-color: ${theme.colors.backgroundDark};
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
`;

const ContentInfo = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
`;

const MetaRow = styled.div`
  display: flex;
  gap: ${theme.spacing.lg};
  margin: ${theme.spacing.lg} 0;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin: ${theme.spacing.xl} 0;
  flex-wrap: wrap;
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxl};
  color: ${theme.colors.error};
`;

const ContentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [content, setContent] = useState<Content | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const contentData = await contentAPI.getContentById(parseInt(id));
        setContent(contentData);
      } catch (err) {
        console.error('Failed to load content:', err);
        setError('Failed to load content details.');
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [id]);

  const handleToggleFavorite = async () => {
    if (!content) return;
    
    try {
      await contentAPI.toggleFavorite(content.id);
      setContent(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  if (loading) {
    return (
      <LoadingContainer>
        <Text>Loading content...</Text>
      </LoadingContainer>
    );
  }

  if (error || !content) {
    return (
      <ErrorContainer>
        <Text>{error || 'Content not found'}</Text>
      </ErrorContainer>
    );
  }

  return (
    <PageContainer>
      <Container>
        <VideoContainer>
          <video
            src={content.videoUrl}
            width="100%"
            height="500px"
            controls
            autoPlay={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            style={{ borderRadius: theme.borderRadius.large }}
          />
        </VideoContainer>

        <ContentInfo>
          <Heading level={1}>{content.title}</Heading>
          
          <MetaRow>
            <MetaItem>
              <Text color="muted">⭐</Text>
              <Text>{content.imdbRating}</Text>
            </MetaItem>
            <MetaItem>
              <Text color="muted">⏱️</Text>
              <Text>{Math.floor(content.durationMinutes / 60)}h {content.durationMinutes % 60}m</Text>
            </MetaItem>
            <MetaItem>
              <Text color="muted">📅</Text>
              <Text>{new Date(content.releaseDate).getFullYear()}</Text>
            </MetaItem>
            <MetaItem>
              <Text color="muted">🎬</Text>
              <Text>{content.director}</Text>
            </MetaItem>
          </MetaRow>

          <ActionButtons>
            <Button onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? '⏸️ Pause' : '▶️ Play'}
            </Button>
            <Button variant="outline" onClick={handleToggleFavorite}>
              {content.isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
            </Button>
          </ActionButtons>

          <Text size="large" style={{ marginBottom: theme.spacing.lg }}>
            {content.description}
          </Text>

          {content.genres.length > 0 && (
            <div style={{ marginBottom: theme.spacing.lg }}>
              <Text weight="bold" style={{ marginBottom: theme.spacing.sm }}>Genres:</Text>
              <Flex gap={theme.spacing.sm} wrap>
                {content.genres.map((genre) => (
                  <span
                    key={genre}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: theme.colors.backgroundLight,
                      borderRadius: theme.borderRadius.small,
                      fontSize: '14px',
                    }}
                  >
                    {genre}
                  </span>
                ))}
              </Flex>
            </div>
          )}

          {content.cast.length > 0 && (
            <div>
              <Text weight="bold" style={{ marginBottom: theme.spacing.sm }}>Cast:</Text>
              <Text color="secondary">{content.cast.join(', ')}</Text>
            </div>
          )}
        </ContentInfo>
      </Container>
    </PageContainer>
  );
};

export default ContentDetail;