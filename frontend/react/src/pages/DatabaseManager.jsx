
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios';
import adminApi from '../api/adminApi';

// Styled Components
const Container = styled.div`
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

const TabsContainer = styled.div`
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

const ContentArea = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  padding: 1.5rem;
  min-height: 60vh;
`;

const ErrorMessage = styled.p`
  color: #d2042d;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

const Button = styled.button`
  background-color: ${props => props.danger ? '#d2042d' : props.secondary ? '#6c757d' : '#007bff'};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
  cursor: pointer;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 0.8;
  }
`;

const TableSelector = styled.div`
  margin-bottom: 2rem;
  select {
    padding: 0.5rem;
    border-radius: 4px;
    border: 1px solid #ddd;
    font-size: 1rem;
    min-width: 200px;
  }
`;

const TableDisplay = styled.div`
  overflow-x: auto;
  margin-bottom: 2rem;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  th {
    text-align: left;
    padding: 0.75rem;
    background-color: #f5f5f5;
    border-bottom: 2px solid #ddd;
  }
  td {
    padding: 0.75rem;
    border-bottom: 1px solid #eee;
  }
  tr:nth-child(even) {
    background-color: #f9f9f9;
  }
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  
  .page-info {
    font-size: 0.9rem;
    color: #666;
  }
  
  .page-controls {
    display: flex;
    gap: 0.5rem;
  }
`;

const QueryEditor = styled.div`
  margin-bottom: 2rem;
  
  textarea {
    width: 100%;
    min-height: 150px;
    padding: 0.75rem;
    border-radius: 4px;
    border: 1px solid #ddd;
    font-family: monospace;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }
`;

const SchemaViewer = styled.div`
  .table-schema {
    margin-bottom: 2rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 1rem;
  }
  
  .table-name {
    font-weight: bold;
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }
  
  .table-description {
    font-style: italic;
    color: #666;
    margin-bottom: 1rem;
  }
`;

const DatabaseManager = () => {
  const [activeTab, setActiveTab] = useState('tables');
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState('');
  const [tableData, setTableData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM users LIMIT 10');
  const [queryResults, setQueryResults] = useState(null);
  const [schema, setSchema] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if admin is logged in
    if (!adminApi.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    
    // Load tables
    fetchTables();
    
    // Load schema if on schema tab
    if (activeTab === 'schema') {
      fetchSchema();
    }
  }, [navigate, activeTab]);
  
  useEffect(() => {
    if (selectedTable) {
      fetchTableData(selectedTable, currentPage, rowsPerPage);
    }
  }, [selectedTable, currentPage, rowsPerPage]);
  
  const fetchTables = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.get('/api/database/tables', {
        headers: { Authorization: `Bearer ${adminApi.getToken()}` }
      });
      
      if (response.data.success) {
        setTables(response.data.tables);
        // Select first table by default if none selected
        if (response.data.tables.length > 0 && !selectedTable) {
          setSelectedTable(response.data.tables[0]);
        }
      } else {
        setError(response.data.error || 'Failed to fetch tables');
      }
    } catch (err) {
      console.error('Error fetching tables:', err);
      setError(err.response?.data?.error || 'Failed to fetch tables');
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        adminApi.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const fetchTableData = async (tableName, page, limit) => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.get(`/api/database/table/${tableName}`, {
        headers: { Authorization: `Bearer ${adminApi.getToken()}` },
        params: { page, limit }
      });
      
      if (response.data.success) {
        setTableData(response.data);
      } else {
        setError(response.data.error || `Failed to fetch data for table: ${tableName}`);
      }
    } catch (err) {
      console.error(`Error fetching table data for ${tableName}:`, err);
      setError(err.response?.data?.error || `Failed to fetch data for table: ${tableName}`);
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        adminApi.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const fetchSchema = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.get('/api/database/schema', {
        headers: { Authorization: `Bearer ${adminApi.getToken()}` }
      });
      
      if (response.data.success) {
        setSchema(response.data.schema);
      } else {
        setError(response.data.error || 'Failed to fetch database schema');
      }
    } catch (err) {
      console.error('Error fetching schema:', err);
      setError(err.response?.data?.error || 'Failed to fetch database schema');
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        adminApi.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const executeQuery = async () => {
    try {
      if (!sqlQuery.trim()) {
        setError('Query cannot be empty');
        return;
      }
      
      if (!sqlQuery.trim().toLowerCase().startsWith('select')) {
        setError('Only SELECT queries are allowed for safety');
        return;
      }
      
      setLoading(true);
      setError('');
      
      const response = await axios.post('/api/database/execute', {
        query: sqlQuery
      }, {
        headers: { Authorization: `Bearer ${adminApi.getToken()}` }
      });
      
      if (response.data.success) {
        setQueryResults(response.data.results);
      } else {
        setError(response.data.error || 'Query execution failed');
      }
    } catch (err) {
      console.error('Error executing query:', err);
      setError(err.response?.data?.error || 'Query execution failed');
      
      // If unauthorized, redirect to login
      if (err.response?.status === 401 || err.response?.status === 403) {
        adminApi.logout();
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };
  
  const exportDatabase = (format = 'json') => {
    window.open(`/api/database/export?format=${format}&token=${adminApi.getToken()}`, '_blank');
  };
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError('');
    
    if (tab === 'schema' && schema.length === 0) {
      fetchSchema();
    }
  };
  
  const renderTablesTab = () => {
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <TableSelector>
            <select
              value={selectedTable}
              onChange={(e) => {
                setSelectedTable(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Select a table</option>
              {tables.map(table => (
                <option key={table} value={table}>{table}</option>
              ))}
            </select>
          </TableSelector>
          
          <div>
            <Button onClick={() => exportDatabase('json')}>Export as JSON</Button>
            <Button onClick={() => exportDatabase('csv')}>Export as CSV</Button>
          </div>
        </div>
        
        {tableData && (
          <>
            <TableDisplay>
              <StyledTable>
                <thead>
                  <tr>
                    {tableData.columns.map(column => (
                      <th key={column.column_name}>{column.column_name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableData.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {tableData.columns.map(column => (
                        <td key={`${rowIndex}-${column.column_name}`}>
                          {row[column.column_name] !== null ? 
                            typeof row[column.column_name] === 'object' ? 
                              JSON.stringify(row[column.column_name]) : 
                              String(row[column.column_name]).substring(0, 100) + (String(row[column.column_name]).length > 100 ? '...' : '') 
                            : 'NULL'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </StyledTable>
            </TableDisplay>
            
            <Pagination>
              <div className="page-info">
                Showing {tableData.rows.length} of {tableData.pagination.total_rows} rows
              </div>
              <div className="page-controls">
                <Button 
                  secondary
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span style={{ padding: '0.5rem' }}>
                  Page {currentPage} of {tableData.pagination.total_pages}
                </span>
                <Button
                  secondary
                  onClick={() => setCurrentPage(prev => Math.min(tableData.pagination.total_pages, prev + 1))}
                  disabled={currentPage === tableData.pagination.total_pages}
                >
                  Next
                </Button>
                
                <select 
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  style={{ marginLeft: '1rem' }}
                >
                  <option value={10}>10 rows</option>
                  <option value={50}>50 rows</option>
                  <option value={100}>100 rows</option>
                  <option value={250}>250 rows</option>
                  <option value={500}>500 rows</option>
                </select>
              </div>
            </Pagination>
          </>
        )}
      </>
    );
  };
  
  const renderQueryTab = () => {
    return (
      <>
        <QueryEditor>
          <h3>SQL Query Editor (SELECT queries only)</h3>
          <textarea
            value={sqlQuery}
            onChange={(e) => setSqlQuery(e.target.value)}
            placeholder="Enter your SQL query here (SELECT queries only)"
          />
          <Button onClick={executeQuery}>Execute Query</Button>
        </QueryEditor>
        
        {queryResults && (
          <div>
            <h3>Query Results ({queryResults.length} rows)</h3>
            <TableDisplay>
              {queryResults.length > 0 ? (
                <StyledTable>
                  <thead>
                    <tr>
                      {Object.keys(queryResults[0]).map(key => (
                        <th key={key}>{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryResults.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {Object.keys(row).map(key => (
                          <td key={`${rowIndex}-${key}`}>
                            {row[key] !== null ? 
                              typeof row[key] === 'object' ? 
                                JSON.stringify(row[key]) : 
                                String(row[key]).substring(0, 100) + (String(row[key]).length > 100 ? '...' : '') 
                              : 'NULL'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </StyledTable>
              ) : (
                <p>No results returned</p>
              )}
            </TableDisplay>
          </div>
        )}
      </>
    );
  };
  
  const renderSchemaTab = () => {
    return (
      <SchemaViewer>
        <h3>Database Schema</h3>
        {schema.map(table => (
          <div key={table.table_name} className="table-schema">
            <div className="table-name">{table.table_name}</div>
            {table.description && <div className="table-description">{table.description}</div>}
            
            <StyledTable>
              <thead>
                <tr>
                  <th>Column</th>
                  <th>Type</th>
                  <th>Nullable</th>
                  <th>Default</th>
                  <th>Description</th>
                  <th>Constraints</th>
                </tr>
              </thead>
              <tbody>
                {table.columns.map(column => (
                  <tr key={column.column_name}>
                    <td>{column.column_name}</td>
                    <td>
                      {column.data_type}
                      {column.character_maximum_length ? `(${column.character_maximum_length})` : ''}
                    </td>
                    <td>{column.is_nullable === 'YES' ? 'Yes' : 'No'}</td>
                    <td>{column.column_default || '-'}</td>
                    <td>{column.column_description || '-'}</td>
                    <td>
                      {table.primary_keys.includes(column.column_name) && <div>Primary Key</div>}
                      {table.foreign_keys.map(fk => 
                        fk.column_name === column.column_name ? (
                          <div key={`fk-${fk.column_name}`}>
                            Foreign Key → {fk.foreign_table_name}.{fk.foreign_column_name}
                          </div>
                        ) : null
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          </div>
        ))}
      </SchemaViewer>
    );
  };
  
  return (
    <Container>
      <Header>
        <Title>Database Manager</Title>
        <div>
          <Button secondary onClick={() => navigate('/admin/dashboard')}>
            Return to Dashboard
          </Button>
        </div>
      </Header>
      
      <TabsContainer>
        <Tab 
          active={activeTab === 'tables'} 
          onClick={() => handleTabChange('tables')}
        >
          Browse Tables
        </Tab>
        <Tab 
          active={activeTab === 'query'} 
          onClick={() => handleTabChange('query')}
        >
          SQL Query
        </Tab>
        <Tab 
          active={activeTab === 'schema'} 
          onClick={() => handleTabChange('schema')}
        >
          Database Schema
        </Tab>
      </TabsContainer>
      
      <ContentArea>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <ErrorMessage>{error}</ErrorMessage>
        ) : (
          <>
            {activeTab === 'tables' && renderTablesTab()}
            {activeTab === 'query' && renderQueryTab()}
            {activeTab === 'schema' && renderSchemaTab()}
          </>
        )}
      </ContentArea>
    </Container>
  );
};

export default DatabaseManager;
