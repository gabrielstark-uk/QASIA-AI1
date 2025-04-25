import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { createPreset, updatePreset, deletePreset, getPresetsByType } from '../api/presetApi';

const Container = styled.div`
  margin-bottom: 1.5rem;
  width: 100%;
`;

const PresetBar = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(0, 0, 0, 0.4);
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 51, 102, 0.2);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 0 10px rgba(255, 0, 51, 0.1);
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

const Label = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
`;

const Select = styled.select`
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: 1px solid rgba(255, 51, 102, 0.3);
  border-radius: 4px;
  padding: 0.5rem;
  font-size: 0.9rem;
  min-width: 180px;
  outline: none;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: rgba(255, 51, 102, 0.8);
    box-shadow: 0 0 0 2px rgba(255, 51, 102, 0.2);
  }
  
  option {
    background: #1a1a1a;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
`;

const Button = styled.button`
  background: ${props => props.primary ? 'linear-gradient(45deg, #FF0033, #FF3366)' : 'rgba(0, 0, 0, 0.4)'};
  color: white;
  border: 1px solid ${props => props.primary ? 'transparent' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  white-space: nowrap;
  
  &:hover {
    background: ${props => props.primary ? 'linear-gradient(45deg, #FF0033, #FF5555)' : 'rgba(0, 0, 0, 0.6)'};
    border-color: ${props => props.primary ? 'transparent' : 'rgba(255, 51, 102, 0.4)'};
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2), 0 0 4px rgba(255, 0, 51, 0.2);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: #1a1a1a;
  border-radius: 8px;
  border: 1px solid rgba(255, 51, 102, 0.3);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5), 0 0 15px rgba(255, 0, 51, 0.3);
  padding: 1.5rem;
  width: 100%;
  max-width: 500px;
  margin: 1rem;
  position: relative;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h2 {
    margin: 0;
    font-size: 1.5rem;
    background: linear-gradient(90deg, #FF0033, #FF3366);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: white;
    transform: scale(1.1);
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
  gap: 0.5rem;
`;

const FormLabel = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
`;

const Input = styled.input`
  background: rgba(0, 0, 0, 0.3);
  color: white;
  border: 1px solid rgba(255, 51, 102, 0.3);
  border-radius: 4px;
  padding: 0.7rem;
  font-size: 0.9rem;
  outline: none;
  transition: all 0.3s ease;
  
  &:focus {
    border-color: rgba(255, 51, 102, 0.8);
    box-shadow: 0 0 0 2px rgba(255, 51, 102, 0.2);
  }
`;

const Textarea = styled.textarea`
  background: rgba(0, 0, 0, 0.3);
  color: white;
  border: 1px solid rgba(255, 51, 102, 0.3);
  border-radius: 4px;
  padding: 0.7rem;
  font-size: 0.9rem;
  outline: none;
  transition: all 0.3s ease;
  min-height: 100px;
  resize: vertical;
  
  &:focus {
    border-color: rgba(255, 51, 102, 0.8);
    box-shadow: 0 0 0 2px rgba(255, 51, 102, 0.2);
  }
`;

const Checkbox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  input {
    accent-color: #FF3366;
    width: 18px;
    height: 18px;
  }
`;

const ModalButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ErrorMessage = styled.div`
  color: #FF3366;
  background: rgba(255, 51, 102, 0.1);
  border: 1px solid rgba(255, 51, 102, 0.3);
  border-radius: 4px;
  padding: 0.5rem;
  margin-top: 1rem;
  font-size: 0.9rem;
`;

const SuccessMessage = styled.div`
  color: #4CAF50;
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 4px;
  padding: 0.5rem;
  margin-top: 1rem;
  font-size: 0.9rem;
`;

/**
 * Preset Manager Component
 * @param {string} presetType - Type of preset (e.g., 'voice_enhancement', 'spatial_audio')
 * @param {Object} currentSettings - Current settings object to save/load
 * @param {Function} onPresetLoad - Callback when a preset is loaded
 */
const PresetManager = ({ presetType, currentSettings, onPresetLoad }) => {
  const [presets, setPresets] = useState([]);
  const [selectedPresetId, setSelectedPresetId] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('save'); // 'save' or 'delete'
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_default: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Load presets when the component mounts or presetType changes
  useEffect(() => {
    loadPresets();
  }, [presetType]);

  const loadPresets = async () => {
    try {
      setLoading(true);
      const data = await getPresetsByType(presetType);
      setPresets(data);
      
      // If there's a default preset, select it
      const defaultPreset = data.find(preset => preset.is_default);
      if (defaultPreset) {
        setSelectedPresetId(defaultPreset.id.toString());
      } else if (data.length > 0) {
        // Otherwise select the first preset
        setSelectedPresetId(data[0].id.toString());
      }
    } catch (error) {
      console.error('Failed to load presets:', error);
      setError('Failed to load presets. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChange = (e) => {
    setSelectedPresetId(e.target.value);
    const preset = presets.find(p => p.id.toString() === e.target.value);
    if (preset && onPresetLoad) {
      onPresetLoad(preset.settings);
    }
  };

  const handleSaveClick = () => {
    setModalMode('save');
    setFormData({
      name: '',
      description: '',
      is_default: false
    });
    setError('');
    setSuccess('');
    setShowModal(true);
  };

  const handleUpdateClick = () => {
    if (!selectedPresetId) return;
    
    const preset = presets.find(p => p.id.toString() === selectedPresetId);
    if (!preset) return;
    
    setModalMode('update');
    setFormData({
      name: preset.name,
      description: preset.description || '',
      is_default: preset.is_default
    });
    setError('');
    setSuccess('');
    setShowModal(true);
  };

  const handleDeleteClick = () => {
    if (!selectedPresetId) return;
    
    setModalMode('delete');
    setError('');
    setSuccess('');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      setLoading(true);
      
      if (modalMode === 'save') {
        const newPreset = {
          name: formData.name,
          description: formData.description,
          preset_type: presetType,
          settings: currentSettings,
          is_default: formData.is_default
        };
        
        await createPreset(newPreset);
        setSuccess(`Preset "${formData.name}" saved successfully!`);
        
        // Reload presets after saving
        await loadPresets();
        
        setTimeout(() => {
          setShowModal(false);
        }, 1500);
      } else if (modalMode === 'update') {
        const updatedPreset = {
          name: formData.name,
          description: formData.description,
          settings: currentSettings,
          is_default: formData.is_default
        };
        
        await updatePreset(selectedPresetId, updatedPreset);
        setSuccess(`Preset "${formData.name}" updated successfully!`);
        
        // Reload presets after updating
        await loadPresets();
        
        setTimeout(() => {
          setShowModal(false);
        }, 1500);
      } else if (modalMode === 'delete') {
        await deletePreset(selectedPresetId);
        setSuccess('Preset deleted successfully!');
        
        // Reload presets after deleting
        await loadPresets();
        
        setTimeout(() => {
          setShowModal(false);
        }, 1500);
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to process your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <PresetBar>
        <Label>Preset:</Label>
        <Select 
          value={selectedPresetId} 
          onChange={handleSelectChange}
          disabled={loading || presets.length === 0}
        >
          {presets.length === 0 && (
            <option value="">No presets available</option>
          )}
          {presets.map(preset => (
            <option key={preset.id} value={preset.id}>
              {preset.name} {preset.is_default ? '(Default)' : ''}
            </option>
          ))}
        </Select>
        
        <ButtonGroup>
          <Button onClick={handleSaveClick} disabled={loading}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
            Save
          </Button>
          
          <Button 
            onClick={handleUpdateClick} 
            disabled={loading || !selectedPresetId || presets.length === 0}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
            Update
          </Button>
          
          <Button 
            onClick={handleDeleteClick} 
            disabled={loading || !selectedPresetId || presets.length === 0}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
            Delete
          </Button>
        </ButtonGroup>
      </PresetBar>
      
      {showModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h2>
                {modalMode === 'save' && 'Save Preset'}
                {modalMode === 'update' && 'Update Preset'}
                {modalMode === 'delete' && 'Delete Preset'}
              </h2>
              <CloseButton onClick={handleCloseModal}>&times;</CloseButton>
            </ModalHeader>
            
            {modalMode === 'delete' ? (
              <>
                <p>Are you sure you want to delete this preset? This action cannot be undone.</p>
                
                <ModalButtons>
                  <Button onClick={handleCloseModal} disabled={loading}>Cancel</Button>
                  <Button primary onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Deleting...' : 'Delete'}
                  </Button>
                </ModalButtons>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                {success && <SuccessMessage>{success}</SuccessMessage>}
              </>
            ) : (
              <Form onSubmit={handleSubmit}>
                <FormGroup>
                  <FormLabel htmlFor="name">Name</FormLabel>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter preset name"
                    required
                    autoFocus
                  />
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="description">Description (optional)</FormLabel>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter preset description"
                  />
                </FormGroup>
                
                <FormGroup>
                  <Checkbox>
                    <input
                      type="checkbox"
                      id="is_default"
                      name="is_default"
                      checked={formData.is_default}
                      onChange={handleInputChange}
                    />
                    <FormLabel htmlFor="is_default">Set as default preset</FormLabel>
                  </Checkbox>
                </FormGroup>
                
                <ModalButtons>
                  <Button type="button" onClick={handleCloseModal} disabled={loading}>
                    Cancel
                  </Button>
                  <Button primary type="submit" disabled={loading}>
                    {loading ? (modalMode === 'save' ? 'Saving...' : 'Updating...') : (modalMode === 'save' ? 'Save Preset' : 'Update Preset')}
                  </Button>
                </ModalButtons>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                {success && <SuccessMessage>{success}</SuccessMessage>}
              </Form>
            )}
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default PresetManager;