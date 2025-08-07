import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Card, Text, Button, Flex, theme } from '../styles/GlobalStyles';
import { ContentListItem, ContentType, ContentRating, contentAPI } from '../services/api';

const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
`;

const ContentImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
`;

const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.8));
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: flex-end;
  padding: ${theme.spacing.md};
`;

const Badge = styled.div<{ type: 'rating' | 'type' | 'favorite' }>`
  position: absolute;
  top: ${theme.spacing.sm};
  ${props => props.type === 'favorite' ? 'right' : 'left'}: ${theme.spacing.sm};
  background-color: ${props => 
    props.type === 'favorite' ? theme.colors.error :
    props.type === 'rating' ? theme.colors.warning :
    theme.colors.primary
  };
  color: white;
  padding: 4px 8px;
  border-radius: ${theme.borderRadius.small};
  font-size: 12px;
  font-weight: 600;
  z-index: 2;
`;

const ContentInfo = styled.div`
  padding: ${theme.spacing.md};
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Title = styled(Text)`
  font-weight: 600;
  margin-bottom: ${theme.spacing.sm};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Description = styled(Text)`
  margin-bottom: ${theme.spacing.md};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const MetaInfo = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
  flex-wrap: wrap;
`;

const MetaItem = styled(Text)`
  background-color: ${theme.colors.backgroundLight};
  padding: 2px 6px;
  border-radius: ${theme.borderRadius.small};
  font-size: 12px;
`;

const ActionBar = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: auto;
`;

const FavoriteButton = styled.button<{ isFavorite: boolean }>`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: ${props => props.isFavorite ? theme.colors.error : theme.colors.textMuted};
  transition: color 0.2s ease;
  
  &:hover {
    color: ${theme.colors.error};
  }
`;

const ProgressBar = styled.div<{ progress: number }>`
  height: 4px;
  background-color: ${theme.colors.backgroundLight};
  border-radius: 2px;
  overflow: hidden;
  margin-top: ${theme.spacing.sm};
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${props => props.progress}%;
    background-color: ${theme.colors.primary};
    transition: width 0.3s ease;
  }
`;

interface ContentCardProps {
  content: ContentListItem;
}

const ContentCard: React.FC<ContentCardProps> = ({ content }) => {
  const [isFavorite, setIsFavorite] = useState(content.isFavorite);
  const [isToggling, setIsToggling] = useState(false);

  const getContentTypeLabel = (type: ContentType): string => {
    switch (type) {
      case ContentType.Movie: return 'Movie';
      case ContentType.TVShow: return 'TV Show';
      case ContentType.Documentary: return 'Documentary';
      case ContentType.Series: return 'Series';
      default: return 'Unknown';
    }
  };

  const getRatingLabel = (rating: ContentRating): string => {
    switch (rating) {
      case ContentRating.G: return 'G';
      case ContentRating.PG: return 'PG';
      case ContentRating.PG13: return 'PG-13';
      case ContentRating.R: return 'R';
      case ContentRating.NC17: return 'NC-17';
      default: return 'NR';
    }
  };

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatGenres = (genres: string[]): string => {
    return genres.slice(0, 2).join(', ');
  };

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isToggling) return;
    
    setIsToggling(true);
    try {
      await contentAPI.toggleFavorite(content.id);
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    } finally {
      setIsToggling(false);
    }
  };

  const progressPercentage = content.watchProgress > 0 
    ? Math.min((content.watchProgress / (content.durationMinutes * 60)) * 100, 100)
    : 0;

  return (
    <StyledCard hover>
      <Link to={`/content/${content.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <ImageContainer>
          <ContentImage 
            src={content.thumbnailUrl} 
            alt={content.title}
            onError={(e) => {
              e.currentTarget.src = `https://via.placeholder.com/400x600/333333/FFFFFF?text=${encodeURIComponent(content.title)}`;
            }}
          />
          <Badge type="type">{getContentTypeLabel(content.type)}</Badge>
          <Badge type="rating">{getRatingLabel(content.rating)}</Badge>
          {isFavorite && <Badge type="favorite">❤️</Badge>}
          <ImageOverlay>
            <Flex gap={theme.spacing.sm}>
              <Button size="small">▶ Play</Button>
              <FavoriteButton
                isFavorite={isFavorite}
                onClick={handleToggleFavorite}
                disabled={isToggling}
              >
                {isFavorite ? '❤️' : '🤍'}
              </FavoriteButton>
            </Flex>
          </ImageOverlay>
        </ImageContainer>

        <ContentInfo>
          <Title size="large" weight="bold">{content.title}</Title>
          
          <Description color="secondary" size="small">
            {content.description}
          </Description>

          <MetaInfo>
            <MetaItem>⭐ {content.imdbRating}</MetaItem>
            <MetaItem>⏱️ {formatDuration(content.durationMinutes)}</MetaItem>
            {content.genres.length > 0 && (
              <MetaItem>{formatGenres(content.genres)}</MetaItem>
            )}
          </MetaInfo>

          {progressPercentage > 0 && (
            <>
              <Text size="small" color="muted">
                Continue watching ({Math.round(progressPercentage)}% complete)
              </Text>
              <ProgressBar progress={progressPercentage} />
            </>
          )}
        </ContentInfo>
      </Link>
    </StyledCard>
  );
};

export default ContentCard;