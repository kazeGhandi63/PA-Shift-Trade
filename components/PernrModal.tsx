import React, { useState } from 'react';

interface PernrModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (pernr: string) => void;
}

const PernrModal: React.FC<PernrModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [pernr, setPernr] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pernr.trim()) {
      onSubmit(pernr.trim());
      setPernr('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10 border-t-8 border-yellow-400 w-full max-w-md m-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700">Action Required</h2>
          <p className="mt-2 text-gray-500">Please enter your PERNR to complete this action. This is only shared with the other Cast Member after a shift is claimed.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="modal-pernr" className="block text-sm font-medium text-gray-700">
              PERNR (Personnel Number)
            </label>
            <input
              id="modal-pernr"
              name="pernr"
              type="text"
              required
              autoFocus
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Your Personnel Number"
              value={pernr}
              onChange={(e) => setPernr(e.target.value)}
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-lg font-bold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PernrModal;
