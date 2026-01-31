import {MongoClient} from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017');
export const db = client.db("mongoApp");

export const checkConnection = async () => {
  try {
    await client.connect(); 
    console.log('Connected successfully to MongoDB server');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};