import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { speakerApi } from '../api/speakerApi';
import { useDropzone } from 'react-dropzone';

// Styled components for speaker management UI
const Container = styled.div`
  background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(245,245,247,0.8) 100%);
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #FF3B30 0%, #FF2D55 50%, #FF9500 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  background: ${props => props.$secondary ? 'transparent' : 'linear-gradient(90deg, #FF3B30, #FF9500)'};
  color: ${props => props.$secondary ? '#FF3B30' : 'white'};
  border: ${props => props.$secondary ? '1px solid #FF3B30' : 'none'};
  border-radius: 50px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const SpeakerList = styled.div`
  margin-bottom: 1rem;
  max-height: 240px;
  overflow-y: auto;
  padding-right: 0.5rem;
`;

const SpeakerCard = styled.div`
  background: ${props => props.selected ? 'rgba(255, 59, 48, 0.1)' : 'white'};
  border: 1px solid ${props => props.selected ? '#FF3B30' : '#e1e1e1'};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(255, 59, 48, 0.05);
    border-color: #FF3B30;
  }
`;

const SpeakerName = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const SpeakerDescription = styled.div`
  font-size: 0.85rem;
  color: #86868b;
`;

const SpeakerActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #FF3B30;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const TextInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e1e1e1;
  border-radius: 8px;
  font-size: 1rem;
  
  &:focus {
    border-color: #FF3B30;
    outline: none;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e1e1e1;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  
  &:focus {
    border-color: #FF3B30;
    outline: none;
  }
`;

const UploadZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? '#FF3B30' : '#ccc'};
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.isDragActive ? 'rgba(255, 59, 48, 0.1)' : 'transparent'};
  margin-bottom: 1rem;
  
  &:hover {
    border-color: #FF3B30;
    background: rgba(255, 59, 48, 0.05);
  }
  
  input {
    display: none;
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
`;

const ErrorMessage = styled.div`
  color: #FF3B30;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

/**
 * SpeakerManager Component
 * Allows management of speaker profiles for voice recognition
 */
const SpeakerManager = ({ onSpeakerSelect, selectedSpeakerId }) => {
  const [speakers, setSpeakers] = useState([]);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [newSpeakerName, setNewSpeakerName] = useState('');
  const [newSpeakerDescription, setNewSpeakerDescription] = useState('');
  const [audioFile, setAudioFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize dropzone for audio file upload
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'audio/*': []
    },
    onDrop: acceptedFiles => {
      if (acceptedFiles.length > 0) {
        setAudioFile(acceptedFiles[0]);
      }
    },
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false)
  });

  // Load speakers on component mount
  useEffect(() => {
    loadSpeakers();
  }, []);

  // Set selected speaker when selectedSpeakerId changes
  useEffect(() => {
    if (selectedSpeakerId && speakers.length > 0) {
      const speaker = speakers.find(s => s.id === selectedSpeakerId);
      setSelectedSpeaker(speaker || null);
    }
  }, [selectedSpeakerId, speakers]);

  // Load speakers from API
  const loadSpeakers = async () => {
    try {
      setIsLoading(true);
      const speakersData = await speakerApi.getSpeakers();
      setSpeakers(speakersData);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to load speakers:', error);
      setError('Failed to load speaker profiles. Please try again.');
      setIsLoading(false);
    }
  };

  // Handle speaker selection
  const handleSpeakerSelect = (speaker) => {
    setSelectedSpeaker(speaker);
    if (onSpeakerSelect) {
      onSpeakerSelect(speaker.id);
    }
  };

  // Create speaker profile
  const handleCreateSpeaker = async () => {
    try {
      if (!newSpeakerName) {
        setError('Speaker name is required');
        return;
      }

      if (!audioFile) {
        setError('Audio sample is required');
        return;
      }

      setIsLoading(true);
      setError('');

      const formData = new FormData();
      formData.append('name', newSpeakerName);
      formData.append('description', newSpeakerDescription);
      formData.append('audio_file', audioFile);

      await speakerApi.createSpeaker(formData);
      
      // Reset form and close modal
      setNewSpeakerName('');
      setNewSpeakerDescription('');
      setAudioFile(null);
      setIsCreateModalOpen(false);
      
      // Reload speaker list
      await loadSpeakers();
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to create speaker:', error);
      setError('Failed to create speaker profile. Please try again.');
      setIsLoading(false);
    }
  };

  // Update speaker profile
  const handleUpdateSpeaker = async () => {
    try {
      if (!selectedSpeaker) return;
      if (!newSpeakerName) {
        setError('Speaker name is required');
        return;
      }

      setIsLoading(true);
      setError('');

      await speakerApi.updateSpeaker(selectedSpeaker.id, {
        name: newSpeakerName,
        description: newSpeakerDescription
      });
      
      // Reset form and close modal
      setIsEditModalOpen(false);
      
      // Reload speaker list
      await loadSpeakers();
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to update speaker:', error);
      setError('Failed to update speaker profile. Please try again.');
      setIsLoading(false);
    }
  };

  // Delete speaker profile
  const handleDeleteSpeaker = async () => {
    try {
      if (!selectedSpeaker) return;

      setIsLoading(true);
      setError('');

      await speakerApi.deleteSpeaker(selectedSpeaker.id);
      
      // Reset selected speaker and close modal
      setSelectedSpeaker(null);
      setIsDeleteModalOpen(false);
      
      // Reload speaker list
      await loadSpeakers();
      
      // Notify parent that speaker was unselected
      if (onSpeakerSelect) {
        onSpeakerSelect(null);
      }
      
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to delete speaker:', error);
      setError('Failed to delete speaker profile. Please try again.');
      setIsLoading(false);
    }
  };

  // Open edit modal
  const openEditModal = () => {
    if (selectedSpeaker) {
      setNewSpeakerName(selectedSpeaker.name);
      setNewSpeakerDescription(selectedSpeaker.description || '');
      setIsEditModalOpen(true);
    }
  };

  return (
    <Container>
      <Title>Speaker Recognition</Title>
      
      <ButtonGroup>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          + Create Speaker Profile
        </Button>
        <Button 
          $secondary 
          onClick={openEditModal} 
          disabled={!selectedSpeaker}
        >
          Edit
        </Button>
        <Button 
          $secondary 
          onClick={() => setIsDeleteModalOpen(true)} 
          disabled={!selectedSpeaker}
        >
          Delete
        </Button>
      </ButtonGroup>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <SpeakerList>
        {isLoading && speakers.length === 0 ? (
          <div>Loading speaker profiles...</div>
        ) : speakers.length === 0 ? (
          <div>No speaker profiles found. Create one to get started.</div>
        ) : (
          speakers.map(speaker => (
            <SpeakerCard 
              key={speaker.id} 
              selected={selectedSpeaker && selectedSpeaker.id === speaker.id}
              onClick={() => handleSpeakerSelect(speaker)}
            >
              <SpeakerName>{speaker.name}</SpeakerName>
              {speaker.description && (
                <SpeakerDescription>{speaker.description}</SpeakerDescription>
              )}
            </SpeakerCard>
          ))
        )}
      </SpeakerList>
      
      {/* Create Speaker Modal */}
      {isCreateModalOpen && (
        <Modal onClick={() => setIsCreateModalOpen(false)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalTitle>Create New Speaker Profile</ModalTitle>
            
            <FormGroup>
              <FormLabel>Speaker Name</FormLabel>
              <TextInput
                type="text"
                value={newSpeakerName}
                onChange={e => setNewSpeakerName(e.target.value)}
                placeholder="Enter speaker name"
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel>Description (optional)</FormLabel>
              <TextArea
                value={newSpeakerDescription}
                onChange={e => setNewSpeakerDescription(e.target.value)}
                placeholder="Enter a description for this speaker"
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel>Voice Sample Audio</FormLabel>
              <UploadZone {...getRootProps()} isDragActive={isDragActive}>
                <input {...getInputProps()} />
                {audioFile ? (
                  <div>
                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Selected file:</p>
                    <p>{audioFile.name}</p>
                  </div>
                ) : (
                  <div>
                    <p>Drag & drop an audio sample here</p>
                    <p style={{ fontSize: '0.9rem', color: '#86868b', marginTop: '0.5rem' }}>
                      or click to browse files
                    </p>
                  </div>
                )}
              </UploadZone>
              <div style={{ fontSize: '0.85rem', color: '#86868b' }}>
                For best results, upload a clear voice sample of at least 10 seconds
              </div>
            </FormGroup>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            
            <ModalActions>
              <Button 
                $secondary 
                onClick={() => {
                  setIsCreateModalOpen(false);
                  setNewSpeakerName('');
                  setNewSpeakerDescription('');
                  setAudioFile(null);
                  setError('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleCreateSpeaker} disabled={isLoading}>
                {isLoading ? 'Creating...' : 'Create Profile'}
              </Button>
            </ModalActions>
          </ModalContent>
        </Modal>
      )}
      
      {/* Edit Speaker Modal */}
      {isEditModalOpen && (
        <Modal onClick={() => setIsEditModalOpen(false)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalTitle>Edit Speaker Profile</ModalTitle>
            
            <FormGroup>
              <FormLabel>Speaker Name</FormLabel>
              <TextInput
                type="text"
                value={newSpeakerName}
                onChange={e => setNewSpeakerName(e.target.value)}
                placeholder="Enter speaker name"
              />
            </FormGroup>
            
            <FormGroup>
              <FormLabel>Description (optional)</FormLabel>
              <TextArea
                value={newSpeakerDescription}
                onChange={e => setNewSpeakerDescription(e.target.value)}
                placeholder="Enter a description for this speaker"
              />
            </FormGroup>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            
            <ModalActions>
              <Button 
                $secondary 
                onClick={() => {
                  setIsEditModalOpen(false);
                  setError('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleUpdateSpeaker} disabled={isLoading}>
                {isLoading ? 'Updating...' : 'Save Changes'}
              </Button>
            </ModalActions>
          </ModalContent>
        </Modal>
      )}
      
      {/* Delete Speaker Modal */}
      {isDeleteModalOpen && (
        <Modal onClick={() => setIsDeleteModalOpen(false)}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalTitle>Delete Speaker Profile</ModalTitle>
            
            <p>
              Are you sure you want to delete the speaker profile for
              <strong> {selectedSpeaker?.name}</strong>?
              This action cannot be undone.
            </p>
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            
            <ModalActions>
              <Button 
                $secondary 
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setError('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleDeleteSpeaker} disabled={isLoading}>
                {isLoading ? 'Deleting...' : 'Delete Profile'}
              </Button>
            </ModalActions>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default SpeakerManager;