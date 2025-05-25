import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { 
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie, Radar } from 'react-chartjs-2';
import { auracastApi } from '../api/auracastApi';
import { 
  FaTachometerAlt, 
  FaChartPie, 
  FaWifi, 
  FaExclamationTriangle, 
  FaShieldAlt, 
  FaChartLine, 
  FaMapMarkerAlt,
  FaSignal
} from 'react-icons/fa';

// Register the required chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Styled components
const DashboardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 20px;
  
  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: white;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
  padding: 20px;
  border: 1px solid rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  
  h3 {
    font-size: 16px;
    margin-top: 0;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #333;
    
    svg {
      color: #e00;
    }
  }
`;

const MapContainer = styled.div`
  position: relative;
  width: 100%;
  height: 300px;
  background-color: rgba(245, 245, 247, 0.7);
  border-radius: 12px;
  overflow: hidden;
`;

const MapPoint = styled.div`
  position: absolute;
  width: ${props => 16 + (props.strength * 20)}px;
  height: ${props => 16 + (props.strength * 20)}px;
  background-color: ${props => props.color};
  border-radius: 50%;
  transform: translate(-50%, -50%);
  top: ${props => props.y}%;
  left: ${props => props.x}%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  z-index: ${props => Math.round(props.strength * 10)};
  transition: all 0.5s ease;
  
  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 50%;
    box-shadow: 0 0 20px ${props => props.color}80;
    animation: pulse 2s infinit e;
  }
  
  @keyframes pulse {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    70% {
      transform: scale(2);
      opacity: 0;
    }
    100% {
      transform: scale(1);
      opacity: 0;
    }
  }
`;

const MapLabel = styled.div`
  position: absolute;
  font-size: 11px;
  color: #fff;
  background: rgba(0, 0, 0, 0.7);
  padding: 2px 6px;
  border-radius: 4px;
  transform: translate(-50%, -110%);
  top: ${props => props.y}%;
  left: ${props => props.x}%;
  white-space: nowrap;
  z-index: ${props => Math.round(props.strength * 10) + 1};
`;

const RadarGrid = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  
  &:before {
    content: '';
    position: absolute;
    width: 70%;
    height: 70%;
    border: 1px dashed rgba(0, 0, 0, 0.1);
    border-radius: 50%;
  }
  
  &:after {
    content: '';
    position: absolute;
    width: 40%;
    height: 40%;
    border: 1px dashed rgba(0, 0, 0, 0.1);
    border-radius: 50%;
  }
`;

const RadarSweep = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 150%;
  height: 150%;
  background: conic-gradient(
    rgba(238, 0, 0, 0.2) 0deg,
    rgba(238, 0, 0, 0) 6deg
  );
  transform-origin: 0 0;
  animation: sweep 5s infinite linear;
  
  @keyframes sweep {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const ChartMessage = styled.div`
  text-align: center;
  padding: 30px;
  color: #666;
  font-style: italic;
`;

const FrequencyInfoPanel = styled.div`
  grid-column: 1 / -1;
  background: white;
  border-radius: 14px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
  padding: 20px;
  border: 1px solid rgba(0, 0, 0, 0.03);
  
  h3 {
    font-size: 16px;
    margin-top: 0;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #333;
    
    svg {
      color: #e00;
    }
  }
`;

const FrequencyBand = styled.div`
  height: 40px;
  background: linear-gradient(to right, 
    rgba(92, 184, 92, 0.7), 
    rgba(91, 192, 222, 0.7), 
    rgba(240, 173, 78, 0.7), 
    rgba(217, 83, 79, 0.7)
  );
  border-radius: 6px;
  position: relative;
  margin-top: 30px;
  margin-bottom: 10px;
`;

const FrequencyMarker = styled.div`
  position: absolute;
  top: -20px;
  left: ${props => props.position}%;
  transform: translateX(-50%);
  font-size: 12px;
  color: #666;
  text-align: center;
  
  &:after {
    content: '';
    position: absolute;
    top: 18px;
    left: 50%;
    height: 50px;
    width: 1px;
    background-color: rgba(0, 0, 0, 0.2);
    z-index: 1;
  }
`;

const TransmitterMarker = styled.div`
  position: absolute;
  bottom: -35px;
  left: ${props => props.position}%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  background-color: ${props => props.color};
  border-radius: 50%;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
  
  &:before {
    content: '';
    position: absolute;
    bottom: 12px;
    left: 50%;
    height: 30px;
    width: 1px;
    background-color: ${props => props.color};
  }
  
  &:after {
    content: '${props => props.label}';
    position: absolute;
    width: max-content;
    bottom: 18px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 11px;
    background-color: ${props => props.color};
    color: white;
    padding: 2px 6px;
    border-radius: 4px;
    white-space: nowrap;
  }
`;

// Helper functions
const getTransmitterColor = (type) => {
  if (type === 'sound_cannon') return '#d9534f';
  if (type === 'auracast_standard') return '#5bc0de';
  if (type.includes('proprietary_band1')) return '#f0ad4e';
  if (type.includes('proprietary_band2')) return '#5cb85c';
  return '#777';
};

const getTransmitterLabel = (type) => {
  if (type === 'sound_cannon') return 'Sound Cannon';
  if (type === 'auracast_standard') return 'Standard';
  if (type.includes('proprietary_band1')) return 'Prop Band 1';
  if (type.includes('proprietary_band2')) return 'Prop Band 2';
  return 'Unknown';
};

const AuracastDashboard = ({ transmitters = [], jammers = [] }) => {
  const [chartData, setChartData] = useState({
    frequencies: [],
    signalStrengths: [],
    typeDistribution: [],
    detectionHistory: []
  });
  
  const [animationFrameId, setAnimationFrameId] = useState(null);
  const mapPointsRef = useRef(new Map());
  
  // Process transmitter data for charts
  useEffect(() => {
    if (!transmitters.length && !jammers.length) return;
    
    // Process frequency data
    const frequencies = transmitters.map(t => t.frequency || 0);
    
    // Process signal strength data
    const signalStrengths = transmitters.map(t => t.signal_strength);
    
    // Process type distribution
    const typeCount = transmitters.reduce((acc, t) => {
      const type = getTransmitterLabel(t.type);
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
    
    // Calculate detection history (this would normally come from a real API with historical data)
    // Here we simulate it with the current data
    const now = new Date();
    const detectionHistory = [
      { time: new Date(now.getTime() - 600000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: jammers.length + Math.floor(Math.random() * 4) },
      { time: new Date(now.getTime() - 480000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: jammers.length + 2 + Math.floor(Math.random() * 3) },
      { time: new Date(now.getTime() - 360000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: jammers.length + 1 + Math.floor(Math.random() * 3) },
      { time: new Date(now.getTime() - 240000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: jammers.length + 3 + Math.floor(Math.random() * 2) },
      { time: new Date(now.getTime() - 120000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: jammers.length + Math.floor(Math.random() * 5) },
      { time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), count: transmitters.length + jammers.length }
    ];
    
    setChartData({
      frequencies,
      signalStrengths,
      typeDistribution: Object.entries(typeCount).map(([type, count]) => ({ type, count })),
      detectionHistory
    });
    
    // Update map points ref
    const newPoints = new Map();
    transmitters.forEach(t => {
      // Create a consistent but random position based on transmitter ID
      const idSum = t.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
      const x = 20 + (idSum % 60); // Keep within 20-80% of the container
      const y = 20 + ((idSum * 7) % 60);
      
      newPoints.set(t.id, {
        x,
        y,
        strength: t.signal_strength,
        color: getTransmitterColor(t.type),
        label: t.name,
        type: t.type
      });
    });
    
    mapPointsRef.current = newPoints;
    
  }, [transmitters, jammers]);
  
  // Configure chart data and options
  const frequencyDistributionData = {
    labels: chartData.typeDistribution.map(d => d.type),
    datasets: [
      {
        label: 'Transmitter Types',
        data: chartData.typeDistribution.map(d => d.count),
        backgroundColor: [
          '#5bc0de',  // Standard
          '#f0ad4e',  // Prop Band 1
          '#5cb85c',  // Prop Band 2
          '#d9534f',  // Sound Cannon
        ],
        borderWidth: 1
      }
    ]
  };
  
  const detectionHistoryData = {
    labels: chartData.detectionHistory.map(d => d.time),
    datasets: [
      {
        label: 'Detected Transmitters',
        data: chartData.detectionHistory.map(d => d.count),
        borderColor: '#e00',
        backgroundColor: 'rgba(238, 0, 0, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };
  
  const signalStrengthData = {
    labels: transmitters.map((t, i) => `Transmitter ${i+1}`),
    datasets: [
      {
        label: 'Signal Strength',
        data: chartData.signalStrengths,
        backgroundColor: transmitters.map(t => getTransmitterColor(t.type)),
        borderColor: transmitters.map(t => getTransmitterColor(t.type)),
        borderWidth: 1
      }
    ]
  };
  
  // Map frequency to position percentage (0-20000Hz to 0-100%)
  const frequencyToPosition = (freq) => {
    // Limit to 0-20000Hz range
    const limitedFreq = Math.min(Math.max(freq, 0), 20000);
    return (limitedFreq / 20000) * 100;
  };
  
  return (
    <>
      <DashboardContainer>
        <ChartCard>
          <h3><FaTachometerAlt /> Transmitter Type Distribution</h3>
          {chartData.typeDistribution.length > 0 ? (
            <Pie data={frequencyDistributionData} options={{
              plugins: {
                legend: {
                  position: 'right',
                }
              }
            }} />
          ) : (
            <ChartMessage>No transmitter data available</ChartMessage>
          )}
        </ChartCard>
        
        <ChartCard>
          <h3><FaChartLine /> Detection History</h3>
          {chartData.detectionHistory.length > 0 ? (
            <Line 
              data={detectionHistoryData} 
              options={{
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      precision: 0
                    }
                  }
                },
                plugins: {
                  tooltip: {
                    callbacks: {
                      label: function(context) {
                        return `${context.parsed.y} transmitters`;
                      }
                    }
                  }
                }
              }} 
            />
          ) : (
            <ChartMessage>No detection history available</ChartMessage>
          )}
        </ChartCard>
        
        <ChartCard>
          <h3><FaSignal /> Signal Strength Analysis</h3>
          {chartData.signalStrengths.length > 0 ? (
            <Bar 
              data={signalStrengthData} 
              options={{
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 1,
                    title: {
                      display: true,
                      text: 'Signal Strength'
                    }
                  }
                }
              }} 
            />
          ) : (
            <ChartMessage>No signal strength data available</ChartMessage>
          )}
        </ChartCard>
        
        <ChartCard>
          <h3><FaMapMarkerAlt /> Signal Location Radar</h3>
          <MapContainer>
            <RadarGrid />
            <RadarSweep />
            {Array.from(mapPointsRef.current.values()).map((point, i) => (
              <React.Fragment key={i}>
                <MapPoint 
                  x={point.x}
                  y={point.y}
                  strength={point.strength}
                  color={point.color}
                />
                <MapLabel
                  x={point.x}
                  y={point.y}
                  strength={point.strength}
                >
                  {point.label}
                </MapLabel>
              </React.Fragment>
            ))}
          </MapContainer>
        </ChartCard>
      </DashboardContainer>
      
      <FrequencyInfoPanel>
        <h3><FaWaveSquare /> Frequency Spectrum Analysis</h3>
        <FrequencyBand>
          <FrequencyMarker position={0}>0 Hz</FrequencyMarker>
          <FrequencyMarker position={25}>5 kHz</FrequencyMarker>
          <FrequencyMarker position={50}>10 kHz</FrequencyMarker>
          <FrequencyMarker position={75}>15 kHz</FrequencyMarker>
          <FrequencyMarker position={100}>20 kHz</FrequencyMarker>
          
          {transmitters.map((transmitter, index) => (
            transmitter.frequency && (
              <TransmitterMarker 
                key={transmitter.id}
                position={frequencyToPosition(transmitter.frequency)}
                color={getTransmitterColor(transmitter.type)}
                label={getTransmitterLabel(transmitter.type)}
              />
            )
          ))}
          
          {jammers.map((jammer, index) => (
            jammer.target_frequency && (
              <TransmitterMarker 
                key={jammer.id}
                position={frequencyToPosition(jammer.target_frequency)}
                color="#5cb85c"
                label="Jammer"
              />
            )
          ))}
        </FrequencyBand>
      </FrequencyInfoPanel>
    </>
  );
};

export default AuracastDashboard;