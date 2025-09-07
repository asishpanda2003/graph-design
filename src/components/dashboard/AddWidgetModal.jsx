import React, { useState } from 'react';
import useDashboardStore from '../../store/dashboardStore';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

const AddWidgetModal = ({ isOpen, onClose, targetCategory }) => {
  const { addWidget } = useDashboardStore();
  const [formData, setFormData] = useState({
    title: '',
    data: ''
  });

  if (!isOpen) return null;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.data) {
      alert('Please fill out all fields.');
      return;
    }

    const newWidget = {
      id: `custom-widget-${Date.now()}`,
      title: formData.title,
      component: 'DynamicWidget',
      data: {
        data: formData.data.split(',').map(Number)
      }
    };
    addWidget(targetCategory, newWidget);
    setFormData({ title: '', data: '' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold mb-4">Add Widget to {targetCategory.toUpperCase()}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Widget Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleFormChange}
            placeholder="e.g., My Custom Graph"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>
        <div>
          <label htmlFor="data" className="block text-sm font-medium text-gray-700">Graph Data (comma-separated values)</label>
          <input
            type="text"
            id="data"
            name="data"
            value={formData.data}
            onChange={handleFormChange}
            placeholder="e.g., 5, 20, 15, 30"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Widget</Button>
        </div>
      </form>
    </Modal>
  );
};
export default AddWidgetModal;