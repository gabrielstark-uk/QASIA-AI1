import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 2rem;
  text-align: center;
  background: rgba(30, 30, 40, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2);
  margin: 2rem auto;
  max-width: 800px;
`;

const ErrorIcon = styled.div`
  font-size: 4rem;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
`;

const ErrorTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--light-text);
`;

const ErrorMessage = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: var(--medium-text);
  line-height: 1.6;
  max-width: 600px;
`;

const ErrorActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 576px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  background: ${props => props.$secondary ? 'transparent' : 'linear-gradient(90deg, var(--primary-color), var(--accent-color))'};
  color: ${props => props.$secondary ? 'var(--primary-color)' : 'white'};
  border: ${props => props.$secondary ? '1px solid var(--primary-color)' : 'none'};
  padding: 0.6rem 1.25rem;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 0, 51, 0.25);
  }
`;

const ErrorDetails = styled.div`
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.9rem;
  color: #999;
  text-align: left;
  max-width: 100%;
  overflow-x: auto;
  display: ${props => props.$show ? 'block' : 'none'};
`;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to an error reporting service
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
    this.setState({ errorInfo });
    
    // In production, you would send this to your error tracking service
    if (process.env.NODE_ENV === 'production') {
      // Example: sendToErrorTrackingService(error, errorInfo);
    }
  }

  toggleDetails = () => {
    this.setState(prevState => ({
      showDetails: !prevState.showDetails
    }));
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false
    });
    
    // Try to recover by refreshing the component
    if (this.props.onReset) {
      this.props.onReset();
    }
  }

  render() {
    if (this.state.hasError) {
      // Render fallback UI
      return (
        <ErrorContainer>
          <ErrorIcon>⚠️</ErrorIcon>
          <ErrorTitle>Something went wrong</ErrorTitle>
          <ErrorMessage>
            We apologize for the inconvenience. The application encountered an unexpected error.
          </ErrorMessage>
          
          <ErrorActions>
            <Button onClick={this.resetError}>Try Again</Button>
            <Button $secondary onClick={this.toggleDetails}>
              {this.state.showDetails ? 'Hide Details' : 'Show Details'}
            </Button>
            <Button $secondary as={Link} to="/">Go to Home</Button>
          </ErrorActions>
          
          <ErrorDetails $show={this.state.showDetails}>
            <p><strong>Error:</strong> {this.state.error && this.state.error.toString()}</p>
            <p><strong>Stack:</strong> {this.state.errorInfo && this.state.errorInfo.componentStack}</p>
          </ErrorDetails>
        </ErrorContainer>
      );
    }

    // If there's no error, render children normally
    return this.props.children;
  }
}

export default ErrorBoundary;