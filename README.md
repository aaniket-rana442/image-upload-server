\# 📸 Scalable Image Upload Server (No Database)



\## 🚀 Project Overview



This project is a scalable backend system that allows users to upload images via an API. The uploaded images are stored in AWS S3, and the system is designed to handle multiple requests efficiently using load balancing.



\---



\## 🛠️ Tech Stack



\* Node.js

\* Express.js

\* AWS S3

\* NGINX (Load Balancer)

\* GitHub Actions (CI Pipeline)



\---



\## ⚙️ Features



\* Upload images using REST API

\* Store images in AWS S3

\* Generate unique file names

\* Run multiple backend servers

\* Load balancing using NGINX

\* Continuous Integration using GitHub Actions



\---



\## 📁 Project Structure



```

image-upload-server/

│

├── server.js

├── package.json

├── package-lock.json

├── test.jpg

├── .gitignore

│

├── .github/

│   └── workflows/

│       └── ci.yml

```



\---



\## 🔧 Setup Instructions



\### 1. Clone Repository



```

git clone <your-repo-url>

cd image-upload-server

```



\---



\### 2. Install Dependencies



```

npm install

```



\---



\### 3. Create `.env` File



Create a file named `.env` in the root folder and add:



```

AWS\_ACCESS\_KEY=your\_access\_key

AWS\_SECRET\_KEY=your\_secret\_key

AWS\_REGION=your\_region

AWS\_BUCKET\_NAME=your\_bucket\_name

```



\---



\### 4. Run Server



```

node server.js

```



\---



\## ⚙️ Running Multiple Instances



Open two terminals:



\### Terminal 1:



```

$env:PORT=3001

node server.js

```



\### Terminal 2:



```

$env:PORT=3002

node server.js

```



\---



\## ⚖️ NGINX Configuration



```

upstream backend\_servers {

&#x20;   server localhost:3001;

&#x20;   server localhost:3002;

}



server {

&#x20;   listen 80;



&#x20;   location / {

&#x20;       proxy\_pass http://backend\_servers;

&#x20;   }

}

```



\---



\## 📡 API Endpoint



\### POST /upload



\* Method: POST

\* Content-Type: multipart/form-data

\* Field name: `image`



\---



\## 🧪 Example Request



```

curl.exe -X POST http://localhost/upload -F "image=@test.jpg"

```



\---



\## 📥 Example Response



```

{

&#x20; "url": "https://your-bucket.s3.amazonaws.com/filename"

}

```



\---



\## 🔁 Load Balancing Verification



Check server logs:



```

Handled by port 3001

Handled by port 3002

```



This confirms that NGINX is distributing requests.



\---



\## 🔄 CI Pipeline (GitHub Actions)



\* Runs on every push and pull request

\* Installs dependencies

\* Starts the server



File location:



```

.github/workflows/ci.yml

```



\---



\## ✅ Final Checklist



\* \[ ] Image upload working

\* \[ ] Images stored in AWS S3

\* \[ ] URL accessible in browser

\* \[ ] Multiple servers running

\* \[ ] NGINX load balancing working

\* \[ ] CI pipeline configured



\---



\## 📌 Notes



\* `.env` file is not included in the repository for security reasons

\* AWS credentials must be kept private



\---



\## 🎯 Conclusion



This project demonstrates backend scalability using load balancing and cloud storage, without relying on a database.



\---



