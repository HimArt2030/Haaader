import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import Modal from '../components/Modal';
import CreateGroupForm from '../components/CreateGroupForm';
import { getGroups, createGroup } from '../services/api';

const GroupsPage = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchGroups = async () => {
    try {
      setLoading(true);
      const fetchedGroups = await getGroups();
      setGroups(fetchedGroups);
    } catch (err) {
      setError('فشل في جلب المجموعات. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleCreateGroup = async (groupData) => {
    try {
      const newGroup = await createGroup(groupData);
      setGroups([newGroup, ...groups]); // Add the new group to the top of the list
      setIsModalOpen(false); // Close the modal on success
    } catch (err) {
      // In a real app, you'd show a more specific error message
      alert('فشل في إنشاء المجموعة.');
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">إدارة المجموعات</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          + إنشاء مجموعة جديدة
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="إنشاء مجموعة جديدة"
      >
        <CreateGroupForm
          onSubmit={handleCreateGroup}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {loading && <p>جاري تحميل المجموعات...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.length > 0 ? (
            groups.map(group => (
              <div key={group.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <h2 className="text-xl font-bold mb-2 text-gray-800">{group.name}</h2>
                <p className="text-gray-600 mb-4 h-16 overflow-hidden">{group.description}</p>
                <div className="text-sm text-gray-500">
                  <span className="font-semibold">رمز الدعوة:</span>
                  <span className="font-mono bg-gray-200 px-2 py-1 rounded ml-2 select-all">{group.invitation_code}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-white rounded-lg shadow-md">
                <p className="text-gray-500">لم تقم بإنشاء أي مجموعات بعد. انقر على "إنشاء مجموعة جديدة" للبدء.</p>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
};

export default GroupsPage;
