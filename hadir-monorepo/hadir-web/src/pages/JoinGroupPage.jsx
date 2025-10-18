import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { joinGroup } from '../services/api';

const JoinGroupPage = () => {
  const [invitationCode, setInvitationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await joinGroup(invitationCode);
      setSuccess(response.message || 'تم الانضمام إلى المجموعة بنجاح!');
      setInvitationCode(''); // Clear the input on success
    } catch (err) {
      setError(err.message || 'فشل الانضمام. يرجى التحقق من الرمز والمحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">الانضمام إلى مجموعة</h1>
        <p className="text-center text-gray-500 mb-6">
          أدخل رمز الدعوة الذي تلقيته من معلمك أو مديرك للانضمام إلى المجموعة.
        </p>

        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-right">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4 text-right">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="invitation-code" className="block text-sm font-medium text-gray-700 text-right mb-2">
              رمز الدعوة
            </label>
            <input
              type="text"
              id="invitation-code"
              value={invitationCode}
              onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-center font-mono tracking-widest"
              required
              placeholder="XXXXXXXX"
              disabled={loading}
              maxLength="8"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors duration-300"
            disabled={loading || !invitationCode}
          >
            {loading ? 'جاري الانضمام...' : 'الانضمام إلى المجموعة'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default JoinGroupPage;
