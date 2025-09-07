import React, { useState } from 'react';
import WidgetGrid from './WidgetGrid';
import AddWidgetModal from './AddWidgetModal';
import Button from '../ui/Button';

const DashboardLayout = ({ dashboard }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleOpenModal = (categoryId) => {
    setSelectedCategory(categoryId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  return (
    <div className="space-y-8">
      {dashboard.categories.map((category) => (
        <section key={category.id}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-700">{category.title}</h2>
            <Button onClick={() => handleOpenModal(category.id)}>
              + Add Widget
            </Button>
          </div>
          <WidgetGrid category={category} />
        </section>
      ))}
      {selectedCategory && (
        <AddWidgetModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          targetCategory={selectedCategory}
        />
      )}
    </div>
  );
};
export default DashboardLayout;