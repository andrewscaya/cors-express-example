const fetch = require('node-fetch');

async function sendOptionsRequest(url) {
  try {
    const response = await fetch(url, {
      method: 'OPTIONS', // Explicitly specify the OPTIONS method
      headers: {
        'Access-Control-Request-Method': 'POST', // Inform the server about the intended method
        'Access-Control-Request-Headers': 'Content-Type, Authorization', // Inform about intended headers
        'Origin': 'http://localhost:3000' // Manually set an origin header for testing
      }
    });

    // The response headers will indicate what the server allows
    const allowedMethods = response.headers.get('Access-Control-Allow-Methods');
    const allowedHeaders = response.headers.get('Access-Control-Allow-Headers');

    console.log('Server allows methods:', allowedMethods);
    console.log('Server allows headers:', allowedHeaders);

  } catch (error) {
    console.error('OPTIONS request failed:', error.message);
  }
}

sendOptionsRequest('http://api.example.com/data');

fetch('http://api.example.com/data', {
    headers: {
        'Access-Control-Request-Method': 'GET', // Inform the server about the intended method
        'Access-Control-Request-Headers': 'Content-Type, Authorization', // Inform about intended headers
        'Origin': 'http://localhost:3000' // Manually set an origin header for testing
    }
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
