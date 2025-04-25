import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const Container = styled.div`
  margin: 20px 0;
  padding: 20px;
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  color: #ffffff;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 24px;
  margin: 0;
  color: #ff3b30;
`;

const FiltersList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
`;

const FilterCard = styled.div`
  background-color: ${props => props.selected ? 'rgba(255, 59, 48, 0.2)' : 'rgba(0, 0, 0, 0.3)'};
  border: 1px solid ${props => props.selected ? '#ff3b30' : '#444'};
  border-radius: 8px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: rgba(255, 59, 48, 0.1);
    border-color: #ff3b30;
  }
`;

const FilterName = styled.h3`
  font-size: 18px;
  margin-top: 0;
  margin-bottom: 10px;
  color: ${props => props.selected ? '#ff3b30' : '#ffffff'};
`;

const FilterType = styled.div`
  font-size: 14px;
  color: #aaa;
  margin-bottom: 10px;
`;

const FilterDescription = styled.p`
  font-size: 14px;
  color: #ccc;
  margin-bottom: 10px;
`;

const Button = styled.button`
  background-color: ${props => props.primary ? '#ff3b30' : 'transparent'};
  color: #ffffff;
  border: 1px solid ${props => props.primary ? '#ff3b30' : '#666'};
  border-radius: 5px;
  padding: 8px 15px;
  font-size: 14px;
  cursor: pointer;
  margin-left: 10px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: ${props => props.primary ? '#ff453a' : 'rgba(255, 59, 48, 0.1)'};
    border-color: #ff3b30;
  }
  
  &:disabled {
    background-color: #555;
    border-color: #555;
    color: #888;
    cursor: not-allowed;
  }
`;

const EditForm = styled.div`
  background-color: rgba(20, 20, 20, 0.7);
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
`;

const FormTitle = styled.h3`
  font-size: 18px;
  margin-top: 0;
  margin-bottom: 20px;
  color: #ff3b30;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-size: 14px;
  color: #ddd;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 12px;
  background-color: rgba(50, 50, 50, 0.8);
  border: 1px solid #444;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  
  &:focus {
    border-color: #ff3b30;
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 8px 12px;
  background-color: rgba(50, 50, 50, 0.8);
  border: 1px solid #444;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  
  &:focus {
    border-color: #ff3b30;
    outline: none;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 8px 12px;
  background-color: rgba(50, 50, 50, 0.8);
  border: 1px solid #444;
  border-radius: 4px;
  color: #fff;
  font-size: 14px;
  min-height: 80px;
  
  &:focus {
    border-color: #ff3b30;
    outline: none;
  }
`;

const EQSlider = styled.div`
  margin-bottom: 10px;
`;

const SliderLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
`;

const SliderFrequency = styled.span`
  font-size: 14px;
  color: #ddd;
`;

const SliderValue = styled.span`
  font-size: 14px;
  color: #ff3b30;
  min-width: 40px;
  text-align: right;
`;

const Slider = styled.input`
  width: 100%;
  -webkit-appearance: none;
  height: 5px;
  border-radius: 5px;
  background: #444;
  outline: none;
  
  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #ff3b30;
    cursor: pointer;
  }
  
  &::-moz-range-thumb {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #ff3b30;
    cursor: pointer;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

const ErrorMessage = styled.div`
  color: #ff3b30;
  margin-top: 10px;
  font-size: 14px;
`;

const Message = styled.div`
  color: ${props => props.error ? '#ff3b30' : '#34c759'};
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
`;

const ApplyButton = styled.button`
  background-color: #ff3b30;
  color: #ffffff;
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  width: 100%;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #ff453a;
  }
  
  &:disabled {
    background-color: #555;
    color: #888;
    cursor: not-allowed;
  }
`;

const NoFiltersMessage = styled.div`
  text-align: center;
  padding: 30px;
  color: #aaa;
  font-style: italic;
`;

const EnvironmentFilterManager = ({ onApplyFilter }) => {
  const [filters, setFilters] = useState([]);
  const [environmentTypes, setEnvironmentTypes] = useState([]);
  const [typeDescriptions, setTypeDescriptions] = useState({});
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    description: '',
    environment_type: '',
    eq_settings: {
      '63Hz': 0,
      '125Hz': 0,
      '250Hz': 0,
      '500Hz': 0,
      '1kHz': 0,
      '2kHz': 0,
      '4kHz': 0,
      '8kHz': 0
    },
    noise_profile: {
      'ambient_noise': 0.5,
      'background_chatter': 0.5,
      'electronic_hum': 0.5
    },
    reverb_settings: {
      'decay': 0.5,
      'damping': 0.5,
      'room_size': 0.5
    },
    is_default: false
  });
  
  // Load environment filters and types on component mount
  useEffect(() => {
    fetchFilters();
    fetchEnvironmentTypes();
  }, []);
  
  const fetchFilters = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/environment-filters/');
      setFilters(response.data.filters || []);
      setError('');
    } catch (err) {
      console.error('Error fetching environment filters:', err);
      setError('Failed to load environment filters');
    } finally {
      setLoading(false);
    }
  };
  
  const fetchEnvironmentTypes = async () => {
    try {
      const response = await axios.get('/api/environment-filters/types');
      setEnvironmentTypes(response.data.types || []);
      setTypeDescriptions(response.data.descriptions || {});
    } catch (err) {
      console.error('Error fetching environment types:', err);
    }
  };
  
  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    setIsEditing(false);
    setIsCreating(false);
    setError('');
    setMessage('');
  };
  
  const handleCreateNew = () => {
    // Reset form with default values
    setFormData({
      id: null,
      name: '',
      description: '',
      environment_type: environmentTypes.length > 0 ? environmentTypes[0] : '',
      eq_settings: {
        '63Hz': 0,
        '125Hz': 0,
        '250Hz': 0,
        '500Hz': 0,
        '1kHz': 0,
        '2kHz': 0,
        '4kHz': 0,
        '8kHz': 0
      },
      noise_profile: {
        'ambient_noise': 0.5,
        'background_chatter': 0.5,
        'electronic_hum': 0.5
      },
      reverb_settings: {
        'decay': 0.5,
        'damping': 0.5,
        'room_size': 0.5
      },
      is_default: false
    });
    
    setSelectedFilter(null);
    setIsEditing(false);
    setIsCreating(true);
    setError('');
    setMessage('');
  };
  
  const handleEditFilter = () => {
    if (!selectedFilter) return;
    
    // Copy selected filter to form
    setFormData({
      id: selectedFilter.id,
      name: selectedFilter.name,
      description: selectedFilter.description || '',
      environment_type: selectedFilter.environment_type,
      eq_settings: selectedFilter.eq_settings || {
        '63Hz': 0,
        '125Hz': 0,
        '250Hz': 0,
        '500Hz': 0,
        '1kHz': 0,
        '2kHz': 0,
        '4kHz': 0,
        '8kHz': 0
      },
      noise_profile: selectedFilter.noise_profile || {
        'ambient_noise': 0.5,
        'background_chatter': 0.5,
        'electronic_hum': 0.5
      },
      reverb_settings: selectedFilter.reverb_settings || {
        'decay': 0.5,
        'damping': 0.5,
        'room_size': 0.5
      },
      is_default: selectedFilter.is_default || false
    });
    
    setIsEditing(true);
    setIsCreating(false);
    setError('');
    setMessage('');
  };
  
  const handleDeleteFilter = async () => {
    if (!selectedFilter) return;
    
    if (!window.confirm(`Are you sure you want to delete "${selectedFilter.name}"?`)) {
      return;
    }
    
    try {
      await axios.delete(`/api/environment-filters/${selectedFilter.id}`);
      setMessage(`Filter "${selectedFilter.name}" deleted successfully`);
      setSelectedFilter(null);
      fetchFilters(); // Refresh the list
    } catch (err) {
      console.error('Error deleting filter:', err);
      setError('Failed to delete filter');
    }
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const handleEQChange = (frequency, value) => {
    setFormData({
      ...formData,
      eq_settings: {
        ...formData.eq_settings,
        [frequency]: parseFloat(value)
      }
    });
  };
  
  const handleNoiseProfileChange = (noiseType, value) => {
    setFormData({
      ...formData,
      noise_profile: {
        ...formData.noise_profile,
        [noiseType]: parseFloat(value)
      }
    });
  };
  
  const handleReverbChange = (reverbParam, value) => {
    setFormData({
      ...formData,
      reverb_settings: {
        ...formData.reverb_settings,
        [reverbParam]: parseFloat(value)
      }
    });
  };
  
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name.trim()) {
      setError('Filter name is required');
      return;
    }
    
    if (!formData.environment_type) {
      setError('Environment type is required');
      return;
    }
    
    try {
      let response;
      
      if (isCreating) {
        // Create new filter
        response = await axios.post('/api/environment-filters/', formData);
        setMessage(`Filter "${formData.name}" created successfully`);
      } else if (isEditing) {
        // Update existing filter
        response = await axios.put(`/api/environment-filters/${formData.id}`, formData);
        setMessage(`Filter "${formData.name}" updated successfully`);
      }
      
      fetchFilters(); // Refresh the list
      setIsEditing(false);
      setIsCreating(false);
      
      // Select the newly created/updated filter
      if (response && response.data) {
        const updatedFilter = await axios.get(`/api/environment-filters/${response.data.filter_id || formData.id}`);
        setSelectedFilter(updatedFilter.data.filter);
      }
    } catch (err) {
      console.error('Error saving filter:', err);
      setError('Failed to save filter');
    }
  };
  
  const handleCancelEdit = () => {
    setIsEditing(false);
    setIsCreating(false);
    setError('');
    setMessage('');
  };
  
  const handleApplyFilter = () => {
    if (selectedFilter && onApplyFilter) {
      onApplyFilter(selectedFilter);
      setMessage(`Applied filter "${selectedFilter.name}" to audio processing`);
    }
  };
  
  // Render EQ sliders
  const renderEQSliders = () => {
    const frequencies = ['63Hz', '125Hz', '250Hz', '500Hz', '1kHz', '2kHz', '4kHz', '8kHz'];
    
    return frequencies.map(freq => (
      <EQSlider key={freq}>
        <SliderLabel>
          <SliderFrequency>{freq}</SliderFrequency>
          <SliderValue>{formData.eq_settings[freq]} dB</SliderValue>
        </SliderLabel>
        <Slider
          type="range"
          min="-10"
          max="10"
          step="0.5"
          value={formData.eq_settings[freq]}
          onChange={(e) => handleEQChange(freq, e.target.value)}
        />
      </EQSlider>
    ));
  };
  
  // Render noise profile sliders
  const renderNoiseProfileSliders = () => {
    const noiseTypes = Object.keys(formData.noise_profile);
    
    return noiseTypes.map(noiseType => (
      <EQSlider key={noiseType}>
        <SliderLabel>
          <SliderFrequency>{noiseType.replace('_', ' ')}</SliderFrequency>
          <SliderValue>{formData.noise_profile[noiseType].toFixed(1)}</SliderValue>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={formData.noise_profile[noiseType]}
          onChange={(e) => handleNoiseProfileChange(noiseType, e.target.value)}
        />
      </EQSlider>
    ));
  };
  
  // Render reverb sliders
  const renderReverbSliders = () => {
    const reverbParams = Object.keys(formData.reverb_settings);
    
    return reverbParams.map(param => (
      <EQSlider key={param}>
        <SliderLabel>
          <SliderFrequency>{param}</SliderFrequency>
          <SliderValue>{formData.reverb_settings[param].toFixed(1)}</SliderValue>
        </SliderLabel>
        <Slider
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={formData.reverb_settings[param]}
          onChange={(e) => handleReverbChange(param, e.target.value)}
        />
      </EQSlider>
    ));
  };
  
  return (
    <Container>
      <Header>
        <Title>Environment Filters</Title>
        <div>
          <Button onClick={handleCreateNew}>Create New</Button>
        </div>
      </Header>
      
      {loading ? (
        <div>Loading environment filters...</div>
      ) : (
        <>
          {filters.length === 0 ? (
            <NoFiltersMessage>No environment filters found. Create a new one to get started.</NoFiltersMessage>
          ) : (
            <FiltersList>
              {filters.map(filter => (
                <FilterCard 
                  key={filter.id} 
                  selected={selectedFilter && selectedFilter.id === filter.id}
                  onClick={() => handleFilterSelect(filter)}
                >
                  <FilterName selected={selectedFilter && selectedFilter.id === filter.id}>
                    {filter.name}
                    {filter.is_default && ' (Default)'}
                  </FilterName>
                  <FilterType>{filter.environment_type}</FilterType>
                  <FilterDescription>{filter.description || 'No description'}</FilterDescription>
                </FilterCard>
              ))}
            </FiltersList>
          )}
          
          {selectedFilter && !isEditing && !isCreating && (
            <>
              <div>
                <Button onClick={handleEditFilter}>Edit</Button>
                <Button onClick={handleDeleteFilter}>Delete</Button>
                <ApplyButton onClick={handleApplyFilter}>
                  Apply "{selectedFilter.name}" Filter
                </ApplyButton>
              </div>
            </>
          )}
          
          {(isEditing || isCreating) && (
            <EditForm>
              <FormTitle>{isCreating ? 'Create New Filter' : 'Edit Filter'}</FormTitle>
              <form onSubmit={handleFormSubmit}>
                <FormGroup>
                  <Label htmlFor="name">Filter Name</Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Conference Room"
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="environment_type">Environment Type</Label>
                  <Select
                    id="environment_type"
                    name="environment_type"
                    value={formData.environment_type}
                    onChange={handleInputChange}
                  >
                    {environmentTypes.map(type => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </FormGroup>
                
                <FormGroup>
                  <Label htmlFor="description">Description</Label>
                  <TextArea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe this environmental filter..."
                  />
                </FormGroup>
                
                <FormGroup>
                  <Label>Equalizer Settings</Label>
                  {renderEQSliders()}
                </FormGroup>
                
                <FormGroup>
                  <Label>Noise Profile</Label>
                  {renderNoiseProfileSliders()}
                </FormGroup>
                
                <FormGroup>
                  <Label>Reverb Settings</Label>
                  {renderReverbSliders()}
                </FormGroup>
                
                <FormGroup>
                  <Label>
                    <Input
                      type="checkbox"
                      name="is_default"
                      checked={formData.is_default}
                      onChange={(e) => setFormData({...formData, is_default: e.target.checked})}
                    />
                    Set as default filter for this environment type
                  </Label>
                </FormGroup>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                
                <ButtonGroup>
                  <Button type="button" onClick={handleCancelEdit}>Cancel</Button>
                  <Button type="submit" primary>Save Filter</Button>
                </ButtonGroup>
              </form>
            </EditForm>
          )}
          
          {message && <Message>{message}</Message>}
        </>
      )}
    </Container>
  );
};

export default EnvironmentFilterManager;