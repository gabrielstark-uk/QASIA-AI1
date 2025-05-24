import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import adminApi from '../api/adminApi';

// Styled Components
const DashboardContainer = styled.div`
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 24px;
  color: #333;
  margin: 0;
`;

const LogoutButton = styled.button`
  background-color: transparent;
  border: 1px solid #d2042d;
  color: #d2042d;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: #d2042d;
    color: white;
  }
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid #ddd;
  margin-bottom: 2rem;
`;

const Tab = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: ${props => props.active ? '#d2042d' : 'transparent'};
  color: ${props => props.active ? 'white' : '#333'};
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.active ? '#b50026' : '#f0f0f0'};
  }
`;

const ActionLink = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  margin-left: 1rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: #0056b3;
  }
`;

const ContentArea = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  padding: 1.5rem;
  min-height: 60vh;
`;

const Button = styled.button`
  background-color: #d2042d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #b50026;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background-color: #f8f8f8;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`;

const StatTitle = styled.h3`
  font-size: 16px;
  color: #555;
  margin-top: 0;
  margin-bottom: 0.5rem;
`;

const StatValue = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
`;

const UserTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  text-align: left;
  padding: 1rem;
  background-color: #f0f0f0;
  border-bottom: 1px solid #ddd;
  font-weight: 600;
  color: #555;
`;

const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f8f8f8;
  }
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const TableCell = styled.td`
  padding: 1rem;
  border-bottom: 1px solid #eee;
`;

const ActionButton = styled.button`
  background-color: ${props => props.danger ? '#f44336' : '#4caf50'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem;
  margin-right: 0.5rem;
  cursor: pointer;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 0.8;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ModalTitle = styled.h2`
  font-size: 20px;
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
  
  &:hover {
    color: #333;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
`;

const Input = styled.input`
  padding: 0.75rem;
  border-radius: 4px;
  border: 1px solid #ddd;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #d2042d;
    box-shadow: 0 0 0 2px rgba(210, 4, 45, 0.2);
  }
`;

const Checkbox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  
  input {
    margin: 0;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`;

const ErrorMessage = styled.p`
  color: #d2042d;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [systemStats, setSystemStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    is_admin: false
  });
  
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if logged in
    if (!adminApi.isAuthenticated()) {
      console.log("Not authenticated, redirecting to login");
      navigate('/admin/login');
      return;
    }
    
    // Initial data loading
    loadData();
  }, [navigate]);
  
  // Loading data with authentication check
  const loadData = async () => {
    if (!adminApi.isAuthenticated()) {
      console.log("Token missing, redirecting to login");
      navigate('/admin/login');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      if (activeTab === 'stats' || activeTab === 'dashboard') {
        const stats = await adminApi.getSystemStats();
        setSystemStats(stats);
      }
      
      if (activeTab === 'users' || activeTab === 'dashboard') {
        const usersList = await adminApi.getUsers();
        setUsers(usersList);
      }
      
    } catch (err) {
      console.error('Data loading error:', err);
      setError('Failed to load data. Please try again.');
      
      // If unauthorized, redirect to login
      if (err.error === 'Authentication required' || err.error === 'Token expired' || err.error === 'Invalid token') {
        console.log("Auth error, logging out:", err.error);
        adminApi.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    loadData();
  };
  
  const handleLogout = () => {
    adminApi.logout();
    navigate('/admin/login');
  };
  
  const openUserModal = (user = null) => {
    if (user) {
      // Editing existing user
      setEditingUser(user);
      setFormData({
        username: user.username,
        email: user.email,
        password: '', // Don't populate password field
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        is_admin: user.is_admin || false
      });
    } else {
      // Creating new user
      setEditingUser(null);
      setFormData({
        username: '',
        email: '',
        password: '',
        first_name: '',
        last_name: '',
        is_admin: false
      });
    }
    
    setShowUserModal(true);
  };
  
  const closeUserModal = () => {
    setShowUserModal(false);
    setEditingUser(null);
    setFormData({
      username: '',
      email: '',
      password: '',
      first_name: '',
      last_name: '',
      is_admin: false
    });
  };
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };
  
  const handleSubmitUser = async (e) => {
    e.preventDefault();
    
    try {
      if (editingUser) {
        // Update existing user
        const userData = { ...formData };
        // Only include password if it's been changed
        if (!userData.password) delete userData.password;
        
        await adminApi.updateUser(editingUser.id, userData);
      } else {
        // Create new user
        await adminApi.createUser(formData);
      }
      
      // Reload user list
      loadData();
      closeUserModal();
      
    } catch (err) {
      console.error('User operation error:', err);
      setError(err.error || 'An error occurred. Please try again.');
    }
  };
  
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await adminApi.deleteUser(userId);
      loadData();
    } catch (err) {
      console.error('Delete user error:', err);
      setError(err.error || 'Failed to delete user. Please try again.');
    }
  };
  
  // Render statistics dashboard
  const renderStats = () => {
    if (!systemStats) return <p>Loading statistics...</p>;
    
    return (
      <>
        <StatsGrid>
          <StatCard>
            <StatTitle>Total Audio Files</StatTitle>
            <StatValue>{systemStats.file_stats.total_files}</StatValue>
          </StatCard>
          
          <StatCard>
            <StatTitle>Processed Files</StatTitle>
            <StatValue>{systemStats.file_stats.processed_files}</StatValue>
          </StatCard>
          
          <StatCard>
            <StatTitle>Speaker Profiles</StatTitle>
            <StatValue>{systemStats.feature_usage.speakers}</StatValue>
          </StatCard>
          
          <StatCard>
            <StatTitle>Spatial Audio Files</StatTitle>
            <StatValue>{systemStats.feature_usage.spatial_audio}</StatValue>
          </StatCard>
          
          <StatCard>
            <StatTitle>AI Noise Components</StatTitle>
            <StatValue>{systemStats.feature_usage.noise_components}</StatValue>
          </StatCard>
          
          <StatCard>
            <StatTitle>Database Size</StatTitle>
            <StatValue>{systemStats.system_stats.database_size_mb} MB</StatValue>
          </StatCard>
        </StatsGrid>
      </>
    );
  };
  
  // Render user management
  const renderUsers = () => {
    return (
      <>
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={() => openUserModal()}>Add New User</Button>
        </div>
        
        <UserTable>
          <thead>
            <tr>
              <TableHeader>Username</TableHeader>
              <TableHeader>Email</TableHeader>
              <TableHeader>Name</TableHeader>
              <TableHeader>Admin</TableHeader>
              <TableHeader>Created</TableHeader>
              <TableHeader>Actions</TableHeader>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  {user.first_name} {user.last_name}
                </TableCell>
                <TableCell>{user.is_admin ? 'Yes' : 'No'}</TableCell>
                <TableCell>
                  {new Date(user.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <ActionButton onClick={() => openUserModal(user)}>
                    Edit
                  </ActionButton>
                  <ActionButton 
                    danger 
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </ActionButton>
                </TableCell>
              </TableRow>
            ))}
            {users.length === 0 && (
              <TableRow>
                <TableCell colSpan="6" style={{ textAlign: 'center' }}>
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </tbody>
        </UserTable>
      </>
    );
  };
  
  return (
    <DashboardContainer>
      <Header>
        <Title>Administrator Dashboard</Title>
        <div>
          <ActionLink onClick={() => navigate('/admin/database')}>Database Manager</ActionLink>
          <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
        </div>
      </Header>
      
      <Tabs>
        <Tab 
          active={activeTab === 'stats'} 
          onClick={() => handleTabChange('stats')}
        >
          System Statistics
        </Tab>
        <Tab 
          active={activeTab === 'users'} 
          onClick={() => handleTabChange('users')}
        >
          User Management
        </Tab>
      </Tabs>
      
      <ContentArea>
        {loading ? (
          <p>Loading data...</p>
        ) : error ? (
          <ErrorMessage>{error}</ErrorMessage>
        ) : (
          activeTab === 'stats' ? renderStats() : renderUsers()
        )}
      </ContentArea>
      
      {/* User Modal */}
      {showUserModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>
                {editingUser ? 'Edit User' : 'Create New User'}
              </ModalTitle>
              <CloseButton onClick={closeUserModal}>&times;</CloseButton>
            </ModalHeader>
            
            <Form onSubmit={handleSubmitUser}>
              <FormGroup>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="password">
                  {editingUser ? 'Password (leave blank to keep unchanged)' : 'Password'}
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required={!editingUser}
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="first_name">First Name</Label>
                <Input
                  id="first_name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                />
              </FormGroup>
              
              <FormGroup>
                <Label htmlFor="last_name">Last Name</Label>
                <Input
                  id="last_name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                />
              </FormGroup>
              
              <FormGroup>
                <Checkbox>
                  <input
                    id="is_admin"
                    name="is_admin"
                    type="checkbox"
                    checked={formData.is_admin}
                    onChange={handleInputChange}
                  />
                  <Label htmlFor="is_admin" style={{ margin: 0 }}>
                    Administrator
                  </Label>
                </Checkbox>
              </FormGroup>
              
              {error && <ErrorMessage>{error}</ErrorMessage>}
              
              <ButtonGroup>
                <LogoutButton type="button" onClick={closeUserModal}>
                  Cancel
                </LogoutButton>
                <Button type="submit">
                  {editingUser ? 'Update User' : 'Create User'}
                </Button>
              </ButtonGroup>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </DashboardContainer>
  );
};

export default AdminDashboard;