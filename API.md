# API Documentation - Undangan Digital

## Base URL

```
http://localhost:3000/api
```

## Authentication

Menggunakan JWT Token di header:

```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### 1. Register User

**POST** `/auth/register`

**Request Body:**

```json
{
  "name": "Budi Santoso",
  "email": "budi@example.com",
  "password": "password123"
}
```

**Response (201 Created):**

```json
{
  "message": "Registrasi berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_123",
    "email": "budi@example.com",
    "name": "Budi Santoso"
  }
}
```

**Error (400 Bad Request):**

```json
{
  "message": "Data tidak lengkap",
  "error": "Mohon isi semua field"
}
```

---

### 2. Login User

**POST** `/auth/login`

**Request Body:**

```json
{
  "email": "budi@example.com",
  "password": "password123"
}
```

**Response (200 OK):**

```json
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_123",
    "email": "budi@example.com",
    "name": "Budi Santoso"
  }
}
```

**Error (401 Unauthorized):**

```json
{
  "message": "Email atau password salah",
  "error": "Authentication failed"
}
```

---

## Invitation Endpoints

### 1. Get All Invitations

**GET** `/invitations`

**Headers:**

```
Authorization: Bearer <token>
```

**Query Parameters:**

- `page`: number (default: 1)
- `limit`: number (default: 10)
- `status`: 'published' | 'draft' (optional)

**Response (200 OK):**

```json
{
  "message": "Undangan berhasil diambil",
  "data": [
    {
      "id": "inv_001",
      "title": "Undangan Pernikahan Budi & Siti",
      "groom": "Budi Santoso",
      "bride": "Siti Nurhaliza",
      "date": "2024-06-15",
      "time": "18:00",
      "location": "Gedung Mewah, Jakarta",
      "template": "elegant",
      "published": true,
      "shareUrl": "https://undangan.link/inv_001",
      "statistics": {
        "views": 245,
        "rsvpResponses": 87,
        "shares": 32
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5
  }
}
```

---

### 2. Create New Invitation

**POST** `/invitations`

**Headers:**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Undangan Pernikahan",
  "groom": "Budi Santoso",
  "bride": "Siti Nurhaliza",
  "date": "2024-06-15",
  "time": "18:00",
  "location": "Gedung Mewah, Jakarta",
  "template": "elegant",
  "colors": {
    "primary": "#e91e63",
    "secondary": "#2c3e50",
    "background": "#ffffff"
  }
}
```

**Response (201 Created):**

```json
{
  "message": "Undangan berhasil dibuat",
  "data": {
    "id": "inv_123",
    "userId": "user_456",
    "title": "Undangan Pernikahan",
    "groom": "Budi Santoso",
    "bride": "Siti Nurhaliza",
    "date": "2024-06-15",
    "time": "18:00",
    "location": "Gedung Mewah, Jakarta",
    "template": "elegant",
    "published": false,
    "shareUrl": "https://undangan.link/inv_123",
    "statistics": {
      "views": 0,
      "rsvpResponses": 0,
      "shares": 0
    },
    "createdAt": "2024-01-17T10:30:00Z",
    "updatedAt": "2024-01-17T10:30:00Z"
  }
}
```

---

### 3. Get Single Invitation

**GET** `/invitations/[id]`

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200 OK):**

```json
{
  "message": "Undangan ditemukan",
  "data": {
    "id": "inv_123",
    "title": "Undangan Pernikahan",
    "groom": "Budi Santoso",
    "bride": "Siti Nurhaliza",
    "date": "2024-06-15",
    "time": "18:00",
    "location": "Gedung Mewah, Jakarta",
    "template": "elegant",
    "colors": {
      "primary": "#e91e63",
      "secondary": "#2c3e50",
      "background": "#ffffff"
    },
    "customText": {
      "welcome": "Dengan hormat...",
      "invitation": "Kami mengundang Anda...",
      "rsvpMessage": "Mohon konfirmasi"
    },
    "rsvp": {
      "enabled": true,
      "deadline": "2024-06-08",
      "confirmationMessage": "Terima kasih"
    },
    "guests": [],
    "published": true,
    "statistics": {
      "views": 245,
      "rsvpResponses": 87,
      "shares": 32
    }
  }
}
```

---

### 4. Update Invitation

**PUT** `/invitations/[id]`

**Headers:**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:** (dapat update field apapun)

```json
{
  "groom": "Budi Hartono",
  "bride": "Siti Juwita",
  "colors": {
    "primary": "#667eea"
  }
}
```

**Response (200 OK):**

```json
{
  "message": "Undangan berhasil diperbarui",
  "data": {
    "id": "inv_123",
    "groom": "Budi Hartono",
    "bride": "Siti Juwita",
    "updatedAt": "2024-01-17T11:45:00Z"
  }
}
```

---

### 5. Delete Invitation

**DELETE** `/invitations/[id]`

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200 OK):**

```json
{
  "message": "Undangan berhasil dihapus"
}
```

---

### 6. Publish Invitation

**PUT** `/invitations/[id]/publish`

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200 OK):**

```json
{
  "message": "Undangan berhasil dipublikasikan",
  "data": {
    "id": "inv_123",
    "published": true,
    "shareUrl": "https://undangan.link/inv_123"
  }
}
```

---

## Guest Endpoints

### 1. Add Guest

**POST** `/invitations/[id]/guests`

**Headers:**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Ahmad Wijaya",
  "email": "ahmad@example.com",
  "phone": "+6281234567890",
  "group": "Keluarga"
}
```

**Response (201 Created):**

```json
{
  "message": "Tamu berhasil ditambahkan",
  "data": {
    "id": "guest_789",
    "name": "Ahmad Wijaya",
    "email": "ahmad@example.com",
    "phone": "+6281234567890",
    "group": "Keluarga"
  }
}
```

---

### 2. Get All Guests

**GET** `/invitations/[id]/guests`

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200 OK):**

```json
{
  "message": "Daftar tamu berhasil diambil",
  "data": [
    {
      "id": "guest_789",
      "name": "Ahmad Wijaya",
      "email": "ahmad@example.com",
      "phone": "+6281234567890",
      "group": "Keluarga",
      "attended": false
    }
  ],
  "total": 1
}
```

---

### 3. Update Guest

**PUT** `/invitations/[id]/guests/[guestId]`

**Headers:**

```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "attended": true,
  "notes": "Dengan 2 orang anak"
}
```

**Response (200 OK):**

```json
{
  "message": "Data tamu berhasil diperbarui"
}
```

---

### 4. Delete Guest

**DELETE** `/invitations/[id]/guests/[guestId]`

**Headers:**

```
Authorization: Bearer <token>
```

**Response (200 OK):**

```json
{
  "message": "Tamu berhasil dihapus"
}
```

---

## RSVP Endpoints

### 1. Submit RSVP Response

**POST** `/rsvp`

**Request Body:**

```json
{
  "invitationId": "inv_123",
  "guestName": "Budi Wijaya",
  "email": "budi@example.com",
  "phone": "+6281234567890",
  "attending": true,
  "mealOption": "nasi kuning",
  "notes": "Saya akan datang dengan istri"
}
```

**Response (201 Created):**

```json
{
  "message": "RSVP berhasil disimpan",
  "data": {
    "id": "rsvp_456",
    "invitationId": "inv_123",
    "guestName": "Budi Wijaya",
    "email": "budi@example.com",
    "attending": true,
    "respondedAt": "2024-01-17T12:00:00Z"
  }
}
```

---

### 2. Get RSVP Responses

**GET** `/invitations/[id]/rsvp`

**Headers:**

```
Authorization: Bearer <token>
```

**Query Parameters:**

- `status`: 'yes' | 'no' (optional)
- `page`: number (default: 1)

**Response (200 OK):**

```json
{
  "message": "RSVP responses berhasil diambil",
  "data": [
    {
      "id": "rsvp_456",
      "guestName": "Budi Wijaya",
      "email": "budi@example.com",
      "attending": true,
      "respondedAt": "2024-01-17T12:00:00Z"
    }
  ],
  "summary": {
    "total": 100,
    "attending": 87,
    "notAttending": 13
  }
}
```

---

## Error Codes

| Code | Message               | Description                      |
| ---- | --------------------- | -------------------------------- |
| 400  | Bad Request           | Data tidak valid                 |
| 401  | Unauthorized          | Token tidak valid atau tidak ada |
| 403  | Forbidden             | Anda tidak punya akses           |
| 404  | Not Found             | Resource tidak ditemukan         |
| 409  | Conflict              | Data sudah ada                   |
| 422  | Unprocessable Entity  | Validation error                 |
| 429  | Too Many Requests     | Rate limit exceeded              |
| 500  | Internal Server Error | Server error                     |

---

## Rate Limiting

- Anonymous: 10 requests per minute
- Authenticated: 60 requests per minute
- Admin: Unlimited

---

## File Upload

### Upload Invitation Cover Image

**POST** `/invitations/[id]/upload`

**Headers:**

```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**

- `file`: File (image/jpeg, image/png - max 5MB)

**Response (200 OK):**

```json
{
  "message": "Gambar berhasil di-upload",
  "data": {
    "url": "https://cdn.undangan.link/covers/inv_123_abc123.jpg"
  }
}
```

---

## Best Practices

1. **Always use HTTPS** in production
2. **Validate input** di client dan server
3. **Use rate limiting** untuk prevent abuse
4. **Store tokens securely** (httpOnly cookies recommended)
5. **Implement pagination** untuk large datasets
6. **Add logging** untuk debugging
7. **Use proper HTTP status codes**
8. **Document API changes**

---

## Example Usage

### JavaScript/Fetch

```javascript
// Login
const response = await fetch("http://localhost:3000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "user@example.com",
    password: "password123",
  }),
});

const data = await response.json();
const token = data.token;

// Create Invitation
const invResponse = await fetch("http://localhost:3000/api/invitations", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    groom: "Budi",
    bride: "Siti",
    date: "2024-06-15",
    time: "18:00",
  }),
});
```

---

**Last Updated**: January 17, 2026
**API Version**: v1.0
