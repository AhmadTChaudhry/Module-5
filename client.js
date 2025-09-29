// client.js
const axios = require('axios');

// IMPORTANT: Replace with the public DNS name of your AWS Load Balancer
const LOAD_BALANCER_DNS = 'IoT-load-balancer-1148730904.us-east-1.elb.amazonaws.com';

const testLoadBalancing = async () => {
    console.log(`Sending 10 health check requests to the load balancer at ${LOAD_BALANCER_DNS}/health...`);
    
    // Send 10 requests to see the traffic split
    for (let i = 0; i < 10; i++) {
        try {
            const response = await axios.get(`${LOAD_BALANCER_DNS}/health`);
            console.log(`Request ${i + 1}: Response from host -> ${response.data.hostname}`);
        } catch (error) {
            console.error(`Request ${i + 1}: Failed to get response - ${error.message}`);
        }
    }

    console.log('\nSending 5 POST requests to create new sensor data...');
    for (let i = 0; i < 5; i++) {
        try {
            const response = await axios.post(LOAD_BALANCER_DNS);
            const serverHost = response.headers['x-served-by']; 
            console.log(`POST Request ${i + 1}: Data created successfully by host -> ${serverHost}`);
        } catch (error) {
            console.error(`POST Request ${i + 1}: Failed to create data - ${error.message}`);
        }
    }
};

testLoadBalancing();