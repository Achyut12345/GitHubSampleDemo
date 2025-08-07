import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #141414;
    color: #ffffff;
    overflow-x: hidden;
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
  }

  input, textarea {
    font-family: inherit;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  /* Scrollbar styles */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #2a2a2a;
  }

  ::-webkit-scrollbar-thumb {
    background: #555;
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #777;
  }
`;

export const theme = {
  colors: {
    primary: '#e50914',
    primaryHover: '#f40612',
    secondary: '#564d4d',
    background: '#141414',
    backgroundLight: '#222222',
    backgroundDark: '#000000',
    text: '#ffffff',
    textSecondary: '#b3b3b3',
    textMuted: '#808080',
    success: '#46d369',
    warning: '#ffa500',
    error: '#e87c03',
    border: '#333333',
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    largeDesktop: '1200px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
  },
  shadows: {
    small: '0 2px 4px rgba(0,0,0,0.1)',
    medium: '0 4px 8px rgba(0,0,0,0.2)',
    large: '0 8px 16px rgba(0,0,0,0.3)',
  },
};

// Common styled components
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: 0 ${theme.spacing.sm};
  }
`;

export const Button = styled.button<{
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}>`
  padding: ${props => 
    props.size === 'small' ? '8px 16px' :
    props.size === 'large' ? '16px 32px' : '12px 24px'
  };
  border-radius: ${theme.borderRadius.medium};
  font-weight: 600;
  font-size: ${props => 
    props.size === 'small' ? '14px' :
    props.size === 'large' ? '18px' : '16px'
  };
  transition: all 0.2s ease;
  cursor: pointer;
  width: ${props => props.fullWidth ? '100%' : 'auto'};
  
  ${props => {
    switch (props.variant) {
      case 'secondary':
        return `
          background-color: ${theme.colors.secondary};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.secondary};
          
          &:hover {
            background-color: ${theme.colors.backgroundLight};
          }
        `;
      case 'outline':
        return `
          background-color: transparent;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};
          
          &:hover {
            background-color: ${theme.colors.backgroundLight};
          }
        `;
      default:
        return `
          background-color: ${theme.colors.primary};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.primary};
          
          &:hover {
            background-color: ${theme.colors.primaryHover};
          }
        `;
    }
  }}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.medium};
  background-color: ${theme.colors.backgroundLight};
  color: ${theme.colors.text};
  font-size: 16px;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }

  &::placeholder {
    color: ${theme.colors.textMuted};
  }
`;

export const Card = styled.div<{ hover?: boolean }>`
  background-color: ${theme.colors.backgroundLight};
  border-radius: ${theme.borderRadius.large};
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  ${props => props.hover && `
    cursor: pointer;
    
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${theme.shadows.large};
    }
  `}
`;

export const Grid = styled.div<{
  columns?: number;
  gap?: string;
  minWidth?: string;
}>`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${props => props.minWidth || '250px'}, 1fr)
  );
  gap: ${props => props.gap || theme.spacing.lg};
  
  @media (max-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(
      auto-fill,
      minmax(${props => props.minWidth ? `calc(${props.minWidth} - 40px)` : '200px'}, 1fr)
    );
    gap: ${theme.spacing.md};
  }
`;

export const Flex = styled.div<{
  direction?: 'row' | 'column';
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch';
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  gap?: string;
  wrap?: boolean;
}>`
  display: flex;
  flex-direction: ${props => props.direction || 'row'};
  align-items: ${props => props.align || 'stretch'};
  justify-content: ${props => props.justify || 'flex-start'};
  gap: ${props => props.gap || '0'};
  flex-wrap: ${props => props.wrap ? 'wrap' : 'nowrap'};
`;

export const Text = styled.p<{
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  weight?: 'normal' | 'medium' | 'bold';
  color?: 'primary' | 'secondary' | 'muted';
  align?: 'left' | 'center' | 'right';
}>`
  font-size: ${props => {
    switch (props.size) {
      case 'small': return '14px';
      case 'large': return '18px';
      case 'xlarge': return '24px';
      default: return '16px';
    }
  }};
  
  font-weight: ${props => {
    switch (props.weight) {
      case 'medium': return '500';
      case 'bold': return '700';
      default: return '400';
    }
  }};
  
  color: ${props => {
    switch (props.color) {
      case 'secondary': return theme.colors.textSecondary;
      case 'muted': return theme.colors.textMuted;
      default: return theme.colors.text;
    }
  }};
  
  text-align: ${props => props.align || 'left'};
  margin: 0;
`;

export const Heading = styled.h1<{
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  color?: 'primary' | 'secondary' | 'muted';
}>`
  font-size: ${props => {
    switch (props.level) {
      case 1: return '3rem';
      case 2: return '2.5rem';
      case 3: return '2rem';
      case 4: return '1.5rem';
      case 5: return '1.25rem';
      case 6: return '1rem';
      default: return '2rem';
    }
  }};
  
  font-weight: 700;
  color: ${props => {
    switch (props.color) {
      case 'secondary': return theme.colors.textSecondary;
      case 'muted': return theme.colors.textMuted;
      default: return theme.colors.text;
    }
  }};
  
  margin: 0;
  line-height: 1.2;
`;