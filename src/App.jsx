import React, { useState } from 'react';

// The UserForm component is now included in the same file to resolve the import error.
const UserForm = () => {
  // State to hold the form data
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    university: '',
    hometown: '',
  });

  // A generic handler to update the state for any input field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Check if all form fields are filled. The button will be disabled if any field is empty.
  const isFormInvalid = !formData.name || !formData.age || !formData.university || !formData.hometown;

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default form submission behavior
    if (!isFormInvalid) {
      // In a real app, you would send the data to a server.
      // We'll use a simple alert for this example.
      alert('Form Submitted!\n' + JSON.stringify(formData, null, 2));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 font-sans">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold text-center text-gray-800">User Information</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Jane Doe"
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Age Field */}
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">
              Age
            </label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g., 21"
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* University Field */}
          <div>
            <label htmlFor="university" className="block text-sm font-medium text-gray-700">
              University
            </label>
            <input
              type="text"
              id="university"
              name="university"
              value={formData.university}
              onChange={handleChange}
              placeholder="e.g., University of Colombo"
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Home Town Field */}
          <div>
            <label htmlFor="hometown" className="block text-sm font-medium text-gray-700">
              Home Town
            </label>
            <input
              type="text"
              id="hometown"
              name="hometown"
              value={formData.hometown}
              onChange={handleChange}
              placeholder="e.g., Kandy"
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isFormInvalid}
              className={`w-full px-4 py-2 font-semibold text-white rounded-md shadow-sm transition-colors duration-300 
                ${isFormInvalid
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                }`}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// The main App component
function App() {
  // State to manage whether the form should be visible
  const [showForm, setShowForm] = useState(false);

  // If showForm is true, we display the form component
  if (showForm) {
    return <UserForm />;
  }

  // Otherwise, we show the welcome screen
  return (
    <div className='bg-[#353935] min-h-screen flex flex-col items-center justify-center'>
      <div className='text-center text-4xl text-white space-y-8'>
        <h1>Welcome to Dream Destination</h1>

        <button
          // Add an onClick event to update the state and show the form
          onClick={() => setShowForm(true)}
          // Corrected the styling classes for the button
          className='text-lg px-10 py-5 border-0 rounded-lg bg-white text-black cursor-pointer'
        >
          Users
        </button>
      </div>
    </div>
  );
}

export default App;

