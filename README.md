
markdown
# Blood Management System (BMS)

The Blood Management System (BMS) is a web application that connects blood donors and recipients. Built using **React.js** for the frontend and **MongoDB** as the backend, the system allows users to register as blood donors or recipients, search for matching blood types, and send donation requests. The system ensures that blood donations are managed efficiently and allows recipients to find available donors based on blood type and location.

## Features

- **Donor Registration**: Donors can register with their blood type, contact information, and location.
- **Recipient Registration**: Recipients can register and search for available donors based on their required blood type and location.
- **Search Functionality**: Recipients can search for compatible donors.
- **Donation Request**: Recipients can send donation requests to available donors.
- **User Notifications**: Both donors and recipients receive notifications for request statuses and updates.
- **Database Management**: The system uses **MongoDB** to store donor and recipient data and track donation statuses.

## Tech Stack

- **Frontend**: React.js, JavaScript, HTML, CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Token)
- **API**: RESTful API

## Prerequisites

Before running the application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **MongoDB** (installed locally or use MongoDB Atlas for a cloud database)
- **npm** or **yarn** (package manager)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/blood-management-system.git
cd blood-management-system
````

### 2. Set up the backend

Navigate to the **backend** directory and install the required dependencies.

```bash
cd backend
npm install
```

### 3. Set up the frontend

Navigate to the **frontend** directory and install the required dependencies.

```bash
cd frontend
npm install
```

### 4. Configure MongoDB

If you’re using MongoDB locally, ensure that your **MongoDB server** is running. If you’re using **MongoDB Atlas**, create a cluster and use the connection string provided by Atlas.

Update the `.env` file in the **backend** directory with your MongoDB URI.

Example:

```env
MONGO_URI=mongodb://localhost:27017/blood_management
```

### 5. Run the application

#### Backend:

Navigate to the **backend** directory and start the server.

```bash
cd backend
npm start
```

The server will run on **[http://localhost:5000](http://localhost:5000)** by default.

#### Frontend:

Navigate to the **frontend** directory and start the React development server.

```bash
cd frontend
npm start
```

The frontend will run on **[http://localhost:3000](http://localhost:3000)** by default.

Now, you can open the application in your browser by going to **[http://localhost:3000](http://localhost:3000)**.

## Usage

* **Donor**: Register as a donor by providing your blood type, contact information, and location. You can then be listed as an available donor for recipients.
* **Recipient**: Register as a recipient and search for donors by blood type and location. You can send donation requests to available donors.

## Testing

To run tests for the backend and frontend:

### Backend Tests:

```bash
cd backend
npm test
```

### Frontend Tests:

```bash
cd frontend
npm test
```

## Contributing

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Make your changes and commit them (`git commit -m 'Add feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Create a new Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

* This project was built as part of a learning exercise to understand full-stack development.
* Thanks to the React.js and MongoDB communities for their resources and tutorials.

```

This README includes sections for setup, installation, usage, testing, contributing, and acknowledgments. You can customize it further based on your specific implementation, the tools you used, or additional features you may have added to the system.
```
