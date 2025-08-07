import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { Container, Heading, Text, Input, Grid, theme } from '../styles/GlobalStyles';
import { ContentListItem, contentAPI } from '../services/api';
import ContentCard from '../components/ContentCard';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const SearchContainer = styled.div`
  margin-bottom: ${theme.spacing.xl};
`;

const Search: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<ContentListItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const query = searchParams.get('q');
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    }
  }, [searchParams]);

  const performSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const searchResults = await contentAPI.searchContent(query);
      setResults(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery.trim() });
    }
  };

  return (
    <PageContainer>
      <Container>
        <SearchContainer>
          <Heading level={2}>Search Content</Heading>
          <form onSubmit={handleSearch} style={{ marginTop: theme.spacing.lg }}>
            <Input
              type="text"
              placeholder="Search for movies, shows, documentaries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </SearchContainer>

        {loading && <Text>Searching...</Text>}
        
        {results.length > 0 && (
          <>
            <Text style={{ marginBottom: theme.spacing.lg }}>
              Found {results.length} results for "{searchParams.get('q')}"
            </Text>
            <Grid minWidth="300px">
              {results.map((content) => (
                <ContentCard key={content.id} content={content} />
              ))}
            </Grid>
          </>
        )}
        
        {!loading && searchParams.get('q') && results.length === 0 && (
          <Text>No results found for "{searchParams.get('q')}"</Text>
        )}
      </Container>
    </PageContainer>
  );
};

export default Search;