import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Auth } from './components/Auth';
import { ExperienceForm } from './components/ExperienceForm';
import { Modal } from './components/Modal';
import { useAuthStore } from './stores/authStore';

function App() {
  const { user } = useAuthStore();
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [editingExperience, setEditingExperience] = useState<any>(null);

  const handleAddExperience = () => {
    setEditingExperience(null);
    setShowExperienceForm(true);
  };

  const handleEditExperience = (experience: any) => {
    setEditingExperience(experience);
    setShowExperienceForm(true);
  };

  const handleCloseForm = () => {
    setShowExperienceForm(false);
    setEditingExperience(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Auth />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAddExperience={handleAddExperience} />
      
      <main className="container mx-auto px-4 py-8">
        <Dashboard onEditExperience={handleEditExperience} />
      </main>

      <Modal 
        isOpen={showExperienceForm} 
        onClose={handleCloseForm}
        title={editingExperience ? "Edit Experience" : "Add New Experience"}
      >
        <ExperienceForm 
          experience={editingExperience}
          onClose={handleCloseForm}
        />
      </Modal>
    </div>
  );
}

export default App;