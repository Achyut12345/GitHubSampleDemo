import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import { Button, Input, Flex, theme } from '../styles/GlobalStyles';

const HeaderContainer = styled.header`
  background-color: ${theme.colors.backgroundDark};
  padding: ${theme.spacing.md} 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: ${theme.shadows.medium};
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: 0 ${theme.spacing.sm};
    gap: ${theme.spacing.md};
  }
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: bold;
  color: ${theme.colors.primary};
  text-decoration: none;
  
  &:hover {
    color: ${theme.colors.primaryHover};
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.tablet}) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: ${theme.colors.textSecondary};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
  
  &:hover {
    color: ${theme.colors.text};
  }
`;

const SearchContainer = styled.div`
  flex: 1;
  max-width: 400px;
  position: relative;
`;

const SearchInput = styled(Input)`
  padding-right: 40px;
`;

const SearchButton = styled.button`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: ${theme.colors.textMuted};
  cursor: pointer;
  padding: 4px;
  
  &:hover {
    color: ${theme.colors.text};
  }
`;

const UserMenu = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

const UserName = styled.span`
  color: ${theme.colors.text};
  font-weight: 500;

  @media (max-width: ${theme.breakpoints.mobile}) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  flex-direction: column;
  gap: 3px;
  background: none;
  border: none;
  cursor: pointer;
  
  span {
    width: 25px;
    height: 3px;
    background-color: ${theme.colors.text};
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  @media (max-width: ${theme.breakpoints.tablet}) {
    display: flex;
  }
`;

const MobileMenu = styled.div<{ isOpen: boolean }>`
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: ${theme.colors.backgroundDark};
  box-shadow: ${theme.shadows.large};
  transform: translateY(${props => props.isOpen ? '0' : '-100%'});
  opacity: ${props => props.isOpen ? '1' : '0'};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transition: all 0.3s ease;

  @media (max-width: ${theme.breakpoints.tablet}) {
    display: block;
  }
`;

const MobileNavLink = styled(Link)`
  display: block;
  padding: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};
  text-decoration: none;
  border-bottom: 1px solid ${theme.colors.border};
  
  &:hover {
    color: ${theme.colors.text};
    background-color: ${theme.colors.backgroundLight};
  }
`;

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">StreamHub</Logo>
        
        <Nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
          <NavLink to="/history">History</NavLink>
        </Nav>

        <SearchContainer>
          <form onSubmit={handleSearch}>
            <SearchInput
              type="text"
              placeholder="Search movies, shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <SearchButton type="submit">
              🔍
            </SearchButton>
          </form>
        </SearchContainer>

        <UserMenu>
          <UserName>Hello, {user?.firstName || user?.username}</UserName>
          <Button variant="outline" size="small" onClick={handleLogout}>
            Logout
          </Button>
        </UserMenu>

        <MobileMenuButton onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span />
          <span />
          <span />
        </MobileMenuButton>
      </HeaderContent>

      <MobileMenu isOpen={isMobileMenuOpen}>
        <MobileNavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</MobileNavLink>
        <MobileNavLink to="/favorites" onClick={() => setIsMobileMenuOpen(false)}>Favorites</MobileNavLink>
        <MobileNavLink to="/history" onClick={() => setIsMobileMenuOpen(false)}>History</MobileNavLink>
        <MobileNavLink to="/profile" onClick={() => setIsMobileMenuOpen(false)}>Profile</MobileNavLink>
        <div style={{ padding: theme.spacing.md, borderBottom: `1px solid ${theme.colors.border}` }}>
          <Button variant="outline" size="small" fullWidth onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </MobileMenu>
    </HeaderContainer>
  );
};

export default Header;