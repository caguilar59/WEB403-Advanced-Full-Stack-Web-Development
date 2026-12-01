# Inventory API

This is the Node.js and MongoDB backend for Module 6, Week 1, Day 1. The assignment's React frontend is reserved for the next homework.

## Setup

1. Install Node.js, MongoDB Community Server, and MongoDB Database Tools (`mongoimport`).
2. From this directory, install the app dependencies with `npm install`.
3. Make sure MongoDB is running on `mongodb://localhost:27017`.
4. Import the supplied line-delimited JSON inventory file from this directory:

   ```sh
   npm run import:inventories
   ```

   This creates the `react-crud` database and replaces its `inventories` collection. The source file is `../inventories.json`.
5. Start the API with `npm start`. It listens on port 8080 and reads the database URL from `.env`.
6. Visit `http://localhost:8080/api/inventories` to retrieve the inventory list.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/inventory` | Create an inventory item |
| GET | `/api/inventory/:id` | Retrieve one item |
| GET | `/api/inventories` | Retrieve all items |
| PUT | `/api/inventory` | Update an item using `_id` in the JSON body |
| PUT | `/api/inventory/:id` | Update an item using the URL id |
| DELETE | `/api/inventory/:id` | Delete an item |

Inventory fields are `prodname` (string), `qty` (non-negative number), `price` (non-negative number), and `status` (string).
