# DeskWerk - AI-Powered Multi-Tenant Ticketing System

A modern **Helpdesk Ticketing System** enhanced with **Generative AI** to improve support efficiency.  
When a ticket is created, the system:

- Generates **AI suggestions** for possible solutions
- Finds **similar historical tickets** using embeddings
- Automatically assigns the ticket to an **agent or resolver**

Built with **Node.js, Express, MongoDB, and Hugging Face AI models**.

---

# 🚀 Features

### 🎫 Ticket Management
- Create tickets with **title, description, department, priority**
- Automatic **agent/resolver assignment**
- Ticket status lifecycle
- Activity logging

### 🤖 AI Assistance
- Generate **solution suggestions using LLM**
- Detect **similar past tickets using embeddings**
- Helps users resolve issues faster

### 🧑‍💼 Smart Assignment
- Assigns available **agent**
- Falls back to **resolver if agent unavailable**
- Department-based routing

### 🔎 Similar Ticket Detection
- Uses **vector embeddings**
- Calculates **cosine similarity**
- Suggests top related tickets

---

# 🏗️ Tech Stack

| Layer | Technology |
|------|------------|
Backend | Node.js |
API Framework | Express.js |
Database | MongoDB |
AI Models | Hugging Face |
Embeddings | `sentence-transformers` |
LLM | `meta-llama` |

# Ticket Creation Flow

```

User Creates Ticket
        │
        ▼
Validate Department
        │
        ▼
Assign Agent
        │
        ▼
Fallback Resolver
        │
        ▼
Generate AI Suggestions
        │
        ▼
Generate Embedding
        │
        ▼
Find Similar Tickets
        │
        ▼
Save Ticket
```
---

## 🔐 Authentication & User Onboarding

The platform implements a **company-based authentication system** where every user belongs to a specific organization. Access is controlled through **email invitations and secure token-based onboarding**.

---

## 🏢 Company Registration Flow

A company must be registered before users can access the platform.

### Step 1: Company Admin Registration

1. A **Company Admin** registers a new company on the platform.
2. During registration:
   - The **company record** is created.
   - The **admin account** for that company is also created.

Example data collected:

- Company Name
- Admin Name
- Admin Email

---

### Step 2: Admin Password Setup

After the company and admin account are created:

1. The system generates a **secure token**.
2. A **password setup email** is sent to the admin.
3. The admin clicks the link in the email.
4. The admin sets their password.

Once the password is set, the **admin account becomes active** and the admin can log in.

---

## 👥 User Onboarding Flow

Users cannot self-register directly.  
They must be **invited by the company admin**.

---

### Step 1: User Requests Access

A user provides their details to the **company admin**, such as:

- Name
- Email
- Organization

---

### Step 2: Admin Sends Invitation

The admin invites the user from the portal.

The system then:

1. Creates a **pending user record**
2. Generates a **secure invitation token**
3. Sends an **invitation email** to the user

The email contains a **registration link** with the token.

Example:

```
https://deskwerk.com/register?token=INVITE_TOKEN
```

---

### Step 3: User Completes Registration

When the user clicks the invitation link:

1. The **registration page opens**
2. Some fields are **pre-filled from the invitation data**, such as:
   - Name
   - Organization

3. The user can complete the remaining information:

- Department
- Password
- Other profile details

After submitting the form, the account becomes **active**.

---

## 🔑 Authentication Summary

| Role | Description |
|-----|-------------|
| Company Admin | Registers the company and manages users |
| User | Invited by admin to join the platform |

---

## 📧 Email-Based Security

The system uses **secure tokens sent via email** for:

- Admin password setup
- User invitations
- Account activation

Tokens ensure that only authorized users can complete registration.

---

## 🛡 Security Features

- Token-based account activation
- Email invitation system
- Company-scoped user accounts
- Controlled user onboarding via admin

---

## 🔄 Authentication Flow Overview

```
Company Admin Registers Company
        │
        ▼
Admin Receives Password Setup Email
        │
        ▼
Admin Sets Password and Logs In
        │
        ▼
Users Request Access
        │
        ▼
Admin Sends Invitation Email
        │
        ▼
User Opens Token Link
        │
        ▼
User Completes Registration
        │
        ▼
User Account Activated
```

---

# ⚙️ Installation

### Clone the Repository

git clone <repo-url>
npm install

### Create .env

PORT=8000
MONGO_URI=""
SECRET_KEY=""
DESKWERK_EMAIL="deskwerk@test.com"
ORG_NAME="DeskWerk"
NODE_ENV="development"
SMTP_HOST=""
SMTP_USER=""
SMTP_PASS=""
HF_TOKEN=""
EMBED_URL="https://api-inference.huggingface.co/pipeline/feature-extraction/sentence-transformers/all-MiniLM-L6-v2"
OpenAI_BASE_URL="https://router.huggingface.co/v1"
suggestionModel="meta-llama/Llama-3.1-8B-Instruct:novita"
embeddingModel="sentence-transformers/all-MiniLM-L6-v2"

### Run server
npm start
