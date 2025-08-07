import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Container, Heading, Text, theme } from '../styles/GlobalStyles';
import { WatchHistory, contentAPI } from '../services/api';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const HistoryItem = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
`;

const HistoryImage = styled.img`
  width: 120px;
  height: 180px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.medium};
`;

const HistoryInfo = styled.div`
  flex: 1;
`;

const History: React.FC = () => {
  const [history, setHistory] = useState<WatchHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const historyData = await contentAPI.getWatchHistory();
        setHistory(historyData);
      } catch (error) {
        console.error('Failed to load history:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  if (loading) {
    return (
      <PageContainer>
        <Container>
          <Text>Loading watch history...</Text>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container>
        <Heading level={2} style={{ marginBottom: theme.spacing.xl }}>
          Watch History
        </Heading>
        
        {history.length > 0 ? (
          <div>
            {history.map((item) => (
              <HistoryItem key={item.id}>
                <HistoryImage 
                  src={item.thumbnailUrl} 
                  alt={item.contentTitle}
                  onError={(e) => {
                    e.currentTarget.src = `https://via.placeholder.com/120x180/333333/FFFFFF?text=${encodeURIComponent(item.contentTitle)}`;
                  }}
                />
                <HistoryInfo>
                  <Text size="large" weight="bold" style={{ marginBottom: theme.spacing.sm }}>
                    {item.contentTitle}
                  </Text>
                  <Text color="secondary" style={{ marginBottom: theme.spacing.sm }}>
                    Watched on {new Date(item.watchedAt).toLocaleDateString()}
                  </Text>
                  <Text size="small" color="muted">
                    Progress: {Math.round((item.progressSeconds / item.totalDurationSeconds) * 100)}%
                    {item.isCompleted && ' (Completed)'}
                  </Text>
                </HistoryInfo>
              </HistoryItem>
            ))}
          </div>
        ) : (
          <Text color="secondary">
            You haven't watched any content yet. Start exploring to build your watch history!
          </Text>
        )}
      </Container>
    </PageContainer>
  );
};

export default History;