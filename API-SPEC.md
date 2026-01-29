# Dicoding Forum API Specification

**Base URL:** `https://forum-api.dicoding.dev/v1`

---

## 1. USERS

### 1.1 Register User
**Endpoint:** `POST /register`  
**Authentication:** No

**Request Body:**
```
name        : string (required) - User's full name
email       : string (required) - User's email address
password    : string (required) - User's password, minimum 6 characters
```

**Response (201 - Created):**
```json
{
    "status": "success",
    "message": "User created",
    "data": {
        "user": {
            "id": "user-123",
            "name": "John Doe",
            "email": "john@example.com",
            "avatar": "https://generated-image-url.jpg"
        }
    }
}
```

---

### 1.2 Login
**Endpoint:** `POST /login`  
**Authentication:** No

**Request Body:**
```
email       : string (required) - User's email address
password    : string (required) - User's password
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}
```

---

### 1.3 Get All Users
**Endpoint:** `GET /users`  
**Authentication:** No

**Parameters:** None

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "users": [
            {
                "id": "john_doe",
                "name": "John Doe",
                "email": "john@example.com",
                "avatar": "https://generated-image-url.jpg"
            }
        ]
    }
}
```

---

### 1.4 Get Own Profile
**Endpoint:** `GET /users/me`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "user": {
            "id": "john_doe",
            "name": "John Doe",
            "email": "john@example.com",
            "avatar": "https://generated-image-url.jpg"
        }
    }
}
```

---

## 2. THREADS

### 2.1 Create Thread
**Endpoint:** `POST /threads`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```
title       : string (required) - Thread title
body        : string (required) - Thread content/body
category    : string (optional) - Thread category
```

**Response (201 - Created):**
```json
{
    "status": "success",
    "message": "Thread created",
    "data": {
        "thread": {
            "id": "thread-1",
            "title": "Thread Pertama",
            "body": "Ini adalah thread pertama",
            "category": "General",
            "createdAt": "2021-06-21T07:00:00.000Z",
            "ownerId": "users-1",
            "upVotesBy": [],
            "downVotesBy": [],
            "totalComments": 0
        }
    }
}
```

---

### 2.2 Get All Threads
**Endpoint:** `GET /threads`  
**Authentication:** No

**Parameters:** None

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "threads": [
            {
                "id": "thread-1",
                "title": "Thread Pertama",
                "body": "Ini adalah thread pertama",
                "category": "General",
                "createdAt": "2021-06-21T07:00:00.000Z",
                "ownerId": "users-1",
                "upVotesBy": [],
                "downVotesBy": [],
                "totalComments": 0
            }
        ]
    }
}
```

---

### 2.3 Get Thread Detail
**Endpoint:** `GET /threads/{threadId}`  
**Authentication:** No

**Path Parameters:**
```
threadId    : string (required) - Thread ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "detailThread": {
            "id": "thread-1",
            "title": "Thread Pertama",
            "body": "Ini adalah thread pertama",
            "category": "General",
            "createdAt": "2021-06-21T07:00:00.000Z",
            "owner": {
                "id": "users-1",
                "name": "John Doe",
                "avatar": "https://generated-image-url.jpg"
            },
            "upVotesBy": [],
            "downVotesBy": [],
            "comments": [
                {
                    "id": "comment-1",
                    "content": "Ini adalah komentar pertama",
                    "createdAt": "2021-06-21T07:00:00.000Z",
                    "owner": {
                        "id": "users-1",
                        "name": "John Doe",
                        "avatar": "https://generated-image-url.jpg"
                    },
                    "upVotesBy": [],
                    "downVotesBy": []
                }
            ]
        }
    }
}
```

---

## 3. COMMENTS

### 3.1 Create Comment
**Endpoint:** `POST /threads/{threadId}/comments`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
```

**Request Body:**
```
content     : string (required) - Comment content
```

**Response (201 - Created):**
```json
{
    "status": "success",
    "message": "Comment created",
    "data": {
        "comment": {
            "id": "comment-1",
            "content": "Ini adalah komentar pertama",
            "createdAt": "2021-06-21T07:00:00.000Z",
            "upVotesBy": [],
            "downVotesBy": [],
            "owner": {
                "id": "users-1",
                "name": "John Doe",
                "email": "john@example.com"
            }
        }
    }
}
```

---

## 4. VOTES

### 4.1 Thread Votes

#### 4.1.1 Up-vote Thread
**Endpoint:** `POST /threads/{threadId}/up-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Thread upvoted",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "threadId": "thread-1",
            "voteType": 1
        }
    }
}
```

---

#### 4.1.2 Down-vote Thread
**Endpoint:** `POST /threads/{threadId}/down-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Thread downvoted",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "threadId": "thread-1",
            "voteType": -1
        }
    }
}
```

---

#### 4.1.3 Neutralize Thread Vote
**Endpoint:** `POST /threads/{threadId}/neutral-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Thread vote neutralized",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "threadId": "thread-1",
            "voteType": 0
        }
    }
}
```

---

### 4.2 Comment Votes

#### 4.2.1 Up-vote Comment
**Endpoint:** `POST /threads/{threadId}/comments/{commentId}/up-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
commentId   : string (required) - Comment ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Comment upvoted",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "commentId": "comment-1",
            "voteType": 1
        }
    }
}
```

---

#### 4.2.2 Down-vote Comment
**Endpoint:** `POST /threads/{threadId}/comments/{commentId}/down-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
commentId   : string (required) - Comment ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Comment downvoted",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "commentId": "comment-1",
            "voteType": -1
        }
    }
}
```

---

#### 4.2.3 Neutralize Comment Vote
**Endpoint:** `POST /threads/{threadId}/comments/{commentId}/neutral-vote`  
**Authentication:** Bearer Token (Required)

**Headers:**
```
Authorization: Bearer <token>
```

**Path Parameters:**
```
threadId    : string (required) - Thread ID
commentId   : string (required) - Comment ID
```

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "Comment vote neutralized",
    "data": {
        "vote": {
            "id": "vote-1",
            "userId": "users-1",
            "commentId": "comment-1",
            "voteType": 0
        }
    }
}
```

---

## 5. LEADERBOARDS

### 5.1 Get Leaderboards
**Endpoint:** `GET /leaderboards`  
**Authentication:** No

**Parameters:** None

**Response (200 - OK):**
```json
{
    "status": "success",
    "message": "ok",
    "data": {
        "leaderboards": [
            {
                "user": {
                    "id": "users-1",
                    "name": "John Doe",
                    "email": "john@example.com",
                    "avatar": "https://generated-image-url.jpg"
                },
                "score": 10
            }
        ]
    }
}
```

---

## NOTES

### Vote Types
- `1` = Up-vote
- `0` = Neutral (no vote)
- `-1` = Down-vote

### Authentication
Endpoints yang memerlukan authentication harus menyertakan Bearer Token di header:
```
Authorization: Bearer <your-token-here>
```

Token didapat dari endpoint `/login`

### Error Response Format
```json
{
    "status": "fail",
    "message": "error message description"
}
```

### Common HTTP Status Codes
- `200` - OK (Request berhasil)
- `201` - Created (Resource berhasil dibuat)
- `400` - Bad Request (Request tidak valid)
- `401` - Unauthorized (Token tidak valid/tidak ada)
- `404` - Not Found (Resource tidak ditemukan)
- `500` - Internal Server Error (Error di server)
