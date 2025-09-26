
import React, { useState } from 'react';
import './cssf/ChatBot.css';
import axios from 'axios';

function ChatBotPage() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    conditions: '',
    bloodGroup: '',
    familyHistory: ''
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:5000/api/patient', formData);
      alert('Patient data saved!');
    } catch (error) {
      console.error(error);
      alert('Error saving data');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Patient Intake Form</h2>
      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="age" placeholder="Age" onChange={handleChange} /><br />
      <input name="conditions" placeholder="Existing Conditions" onChange={handleChange} /><br />
      <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} /><br />
      <input name="familyHistory" placeholder="Family Disease History" onChange={handleChange} /><br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ChatBotPage;
