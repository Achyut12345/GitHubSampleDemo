import React from 'react';
import styled from 'styled-components';
import { Container, Heading, Text, Card, theme } from '../styles/GlobalStyles';
import { useAuth } from '../contexts/AuthContext';

const PageContainer = styled.div`
  padding: ${theme.spacing.xl} 0;
`;

const ProfileCard = styled(Card)`
  max-width: 600px;
  margin: 0 auto;
  padding: ${theme.spacing.xxl};
`;

const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.md} 0;
  border-bottom: 1px solid ${theme.colors.border};
`;

const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <PageContainer>
        <Container>
          <Text>Loading profile...</Text>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container>
        <ProfileCard>
          <Heading level={2} style={{ textAlign: 'center', marginBottom: theme.spacing.xl }}>
            My Profile
          </Heading>
          
          <ProfileInfo>
            <InfoRow>
              <Text weight="bold">First Name:</Text>
              <Text>{user.firstName}</Text>
            </InfoRow>
            
            <InfoRow>
              <Text weight="bold">Last Name:</Text>
              <Text>{user.lastName}</Text>
            </InfoRow>
            
            <InfoRow>
              <Text weight="bold">Username:</Text>
              <Text>{user.username}</Text>
            </InfoRow>
            
            <InfoRow>
              <Text weight="bold">Email:</Text>
              <Text>{user.email}</Text>
            </InfoRow>
            
            <InfoRow>
              <Text weight="bold">Member Since:</Text>
              <Text>{new Date(user.createdAt).toLocaleDateString()}</Text>
            </InfoRow>
          </ProfileInfo>
        </ProfileCard>
      </Container>
    </PageContainer>
  );
};

export default Profile;