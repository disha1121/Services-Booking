const axios = require('axios');

const testAPI = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/services');
    console.log('Services fetched successfully:', res.data.length);
    res.data.forEach(s => console.log(`- ${s.name} ($${s.price})`));
  } catch (error) {
    console.error('API Error:', error.message);
    if (error.response) {
        console.error('Status:', error.response.status);
        console.error('Data:', error.response.data);
    }
  }
};

testAPI();