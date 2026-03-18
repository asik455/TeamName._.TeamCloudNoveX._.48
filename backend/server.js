require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, ScanCommand, GetCommand, PutCommand } = require("@aws-sdk/lib-dynamodb");

const app = express();
const PORT = process.env.PORT || 5000;

// Update this origin when you deploy your React frontend!
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Setup DynamoDB client pointing to Stockholm
const client = new DynamoDBClient({ region: "eu-north-1" });
const docClient = DynamoDBDocumentClient.from(client);

// 1. Fetch all registered doctors
app.get('/api/doctors', async (req, res) => {
    try {
        const docs = await docClient.send(new ScanCommand({ TableName: "DoctorsTable" }));
        const transformedDocs = docs.Items.map(d => ({...d, id: d.doctorId }));
        res.status(200).json(transformedDocs);
    } catch (error) {
        console.error("Error fetching doctors:", error);
        res.status(500).json({ error: error.message });
    }
});

// 2. Save User Details (called by frontend after Cognito Login)
app.post('/api/users', async (req, res) => {
    try {
        const user = req.body;
        const tableName = user.role === 'doctor' ? "DoctorsTable" : "UsersTable";
        const partitionKeyName = user.role === 'doctor' ? "doctorId" : "userId";
        
        const existing = await docClient.send(new GetCommand({
            TableName: tableName,
            Key: { [partitionKeyName]: user.userId }
        }));

        if (!existing.Item) {
            const newItem = {
                [partitionKeyName]: user.userId,
                email: user.email,
                name: user.name,
                role: user.role,
                createdAt: new Date().toISOString()
            };
            
            if (user.role === 'doctor') {
                newItem.specialization = "General Practitioner";
                newItem.experience = "New Doctor";
                newItem.rating = "5.0";
                newItem.fee = "$100";
            }

            await docClient.send(new PutCommand({ TableName: tableName, Item: newItem }));
            return res.status(201).json({ message: "User Created", user: newItem });
        }

        res.status(200).json({ message: "User already exists", user: existing.Item });
    } catch (error) {
        console.error("Error saving user:", error);
        res.status(500).json({ error: error.message });
    }
});

// 3. Save a new booking
app.post('/api/bookings', async (req, res) => {
    try {
        const body = req.body;
        const newBooking = {
            bookingId: `book-${Date.now()}`,
            doctorId: body.doctorId,
            patientId: body.patientId || "temp-patient", 
            date: body.date,
            time: body.time,
            status: "PENDING",
            meetLink: `https://meet.jit.si/MediConsult-${Date.now()}`
        };
        await docClient.send(new PutCommand({ TableName: "BookingsTable", Item: newBooking }));
        res.status(201).json(newBooking);
    } catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({ error: error.message });
    }
});

// Basic health check
app.get('/', (req, res) => res.send('MediConsult EC2 Backend is Running!'));

app.listen(PORT, () => {
    console.log(`Backend running on EC2 instance (or localhost) on port ${PORT}`);
});
