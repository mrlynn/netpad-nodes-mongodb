import React from 'react';
import { Handle, Position } from 'reactflow';

function MongoDBInsertNode({ data, selected, id }) {
  console.log('MongoDB Insert Node loaded from community package');
  
  return React.createElement('div', {
    style: {
      padding: '12px',
      minWidth: '200px',
      backgroundColor: selected ? '#e8f5e8' : '#ffffff',
      border: selected ? '2px solid #4CAF50' : '1px solid #ddd',
      borderRadius: '8px',
      boxShadow: selected 
        ? '0 4px 12px rgba(76, 175, 80, 0.3)' 
        : '0 2px 8px rgba(0,0,0,0.1)',
      position: 'relative'
    }
  }, [
    React.createElement(Handle, {
      key: 'input',
      type: 'target',
      position: Position.Left,
      id: 'input',
      style: { background: '#555', border: '2px solid #fff' }
    }),
    
    React.createElement('div', {
      key: 'content',
      style: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }
    }, [
      React.createElement('div', {
        key: 'icon',
        style: {
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          backgroundColor: '#4CAF50',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '14px'
        }
      }, '➕'),
      
      React.createElement('span', {
        key: 'title',
        style: { fontWeight: 'bold', fontSize: '14px' }
      }, 'MongoDB Insert')
    ]),
    
    React.createElement('div', {
      key: 'description',
      style: { fontSize: '12px', color: '#666', marginBottom: '8px' }
    }, 'Insert documents into MongoDB collection'),
    
    data.collection && React.createElement('div', {
      key: 'collection',
      style: {
        fontSize: '11px',
        padding: '2px 8px',
        backgroundColor: '#f5f5f5',
        borderRadius: '12px',
        border: '1px solid #ddd'
      }
    }, `Collection: ${data.collection}`),
    
    React.createElement(Handle, {
      key: 'output',
      type: 'source',
      position: Position.Right,
      id: 'output',
      style: { background: '#555', border: '2px solid #fff' }
    })
  ]);
}

export default MongoDBInsertNode;