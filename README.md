# SmartLife Foundations Contact App 📞

A simple full-stack contact form app built for SmartLife Foundations to collect volunteer messages.  
Built with React (Vite) frontend, Express backend, and MongoDB database.

*This project supports SmartLife Foundations' mission by connecting volunteers with community initiatives.*

---

## Features ✨

- Full-stack contact form for volunteers  
- React + Vite frontend  
- Express backend API  
- MongoDB for storing volunteer messages  

---

## Setup 🛠️

1. **Clone the repository:**

    ```bash
    git clone https://github.com/your-org/smartlife-contact.git
    cd smartlife-contact
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Configure environment variables:**

    Create a `.env` file inside the `server` folder with:

    ```
    MONGO_URI=mongodb://localhost:27017/smartlife
    ```

4. **Run the app:**

    ```bash
    npm run dev
    ```

- Frontend: [http://localhost:5173](http://localhost:5173)  
- Backend: [http://localhost:5000](http://localhost:5000)  

---

## API Endpoint 🚀

### `POST /volunteer`

Send a JSON body with the following format:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "message": "Your message"
}
```
---

## About 💡
SmartLife Foundations is an NGO connecting volunteers with community initiatives to make a positive impact.

---

## Notes ⚠️

- The .env file is included in .gitignore for security. 
- Make sure MongoDB is running locally or update MONGO_URI accordingly.

---

## Author 👩‍💻 
**Shreya Raj** 
GitHub: [shreyax-r](https://github.com/shreyax-r) 
Email: rshreya2024@gmail.com
