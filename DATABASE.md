## 💾 Database Schema - MongoDB

Dokumentasi lengkap untuk struktur database MongoDB Undangan Digital.

---

## Collections

Aplikasi menggunakan 5 main collections:

1. **users** - Informasi user
2. **invitations** - Data undangan
3. **guests** - Daftar tamu
4. **rsvp_responses** - Respons RSVP
5. **templates** - Template definitions

---

## 1. Users Collection

Menyimpan data user dan akun.

### Schema

```javascript
{
  _id: ObjectId,
  email: String (unique, required),
  name: String (required),
  password: String (hashed, required),
  phone: String,
  address: String,
  profileImage: String,
  createdAt: Date,
  updatedAt: Date,
  isActive: Boolean,
  lastLogin: Date,
  invitations: [ObjectId],  // Reference ke invitations
  preferences: {
    language: String,
    theme: String,
    notifications: Boolean
  }
}
```

### Indexes

```javascript
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });
```

### Example

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "email": "budi@example.com",
  "name": "Budi Santoso",
  "password": "$2b$10$abcdefghijklmnopqrstuvwxyz",
  "phone": "+6281234567890",
  "address": "Jl. Sudirman No. 123",
  "createdAt": ISODate("2024-01-17T10:00:00Z"),
  "updatedAt": ISODate("2024-01-17T10:00:00Z"),
  "isActive": true,
  "invitations": [ObjectId("507f1f77bcf86cd799439012")]
}
```

---

## 2. Invitations Collection

Menyimpan semua data undangan.

### Schema

```javascript
{
  _id: ObjectId,
  userId: ObjectId (required),  // Reference ke users
  title: String (required),
  groom: String (required),
  bride: String (required),
  date: Date (required),
  time: String (required, format: HH:mm),
  location: String,
  template: String,  // elegant, modern, traditional, romantic, minimalist

  colors: {
    primary: String (hex color),
    secondary: String (hex color),
    background: String (hex color)
  },

  images: {
    cover: String (URL),
    groom: String (URL),
    bride: String (URL),
    gallery: [String]  // Array of URLs
  },

  customText: {
    welcome: String,
    invitation: String,
    rsvpMessage: String
  },

  rsvp: {
    enabled: Boolean,
    deadline: Date,
    confirmationMessage: String,
    mealOptions: [String]  // Opsi makanan
  },

  published: Boolean,
  shareUrl: String,

  statistics: {
    views: Number,
    rsvpResponses: Number,
    rsvpYes: Number,
    rsvpNo: Number,
    shares: Number
  },

  createdAt: Date,
  updatedAt: Date,
  publishedAt: Date
}
```

### Indexes

```javascript
db.invitations.createIndex({ userId: 1, createdAt: -1 });
db.invitations.createIndex({ published: 1 });
db.invitations.createIndex({ date: 1 });
db.invitations.createIndex({ shareUrl: 1 }, { unique: true });
```

### Example

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "userId": ObjectId("507f1f77bcf86cd799439011"),
  "title": "Undangan Pernikahan Budi & Siti",
  "groom": "Budi Santoso",
  "bride": "Siti Nurhaliza",
  "date": ISODate("2024-06-15T18:00:00Z"),
  "time": "18:00",
  "location": "Gedung Mewah, Jl. Sudirman No. 123, Jakarta Selatan",
  "template": "elegant",
  "colors": {
    "primary": "#e91e63",
    "secondary": "#2c3e50",
    "background": "#ffffff"
  },
  "published": true,
  "shareUrl": "https://undangan.link/inv_001",
  "statistics": {
    "views": 245,
    "rsvpResponses": 87,
    "rsvpYes": 87,
    "rsvpNo": 0,
    "shares": 32
  },
  "createdAt": ISODate("2024-01-17T10:30:00Z"),
  "publishedAt": ISODate("2024-01-17T11:00:00Z")
}
```

---

## 3. Guests Collection

Menyimpan daftar tamu untuk setiap undangan.

### Schema

```javascript
{
  _id: ObjectId,
  invitationId: ObjectId (required),  // Reference ke invitations
  name: String (required),
  email: String,
  phone: String,
  group: String,  // Keluarga, Teman kerja, Teman, dll
  notes: String,
  rsvpStatus: String,  // pending, yes, no
  rsvpResponseId: ObjectId,  // Reference ke rsvp_responses
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.guests.createIndex({ invitationId: 1 });
db.guests.createIndex({ email: 1 });
db.guests.createIndex({ rsvpStatus: 1 });
```

### Example

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "invitationId": ObjectId("507f1f77bcf86cd799439012"),
  "name": "Ahmad Wijaya",
  "email": "ahmad@example.com",
  "phone": "+6281234567890",
  "group": "Keluarga",
  "notes": "Dengan 2 orang anak",
  "rsvpStatus": "yes",
  "createdAt": ISODate("2024-01-17T10:30:00Z")
}
```

---

## 4. RSVP Responses Collection

Menyimpan respons RSVP dari tamu.

### Schema

```javascript
{
  _id: ObjectId,
  invitationId: ObjectId (required),
  guestId: ObjectId,  // Reference ke guests (optional)
  guestName: String (required),
  email: String,
  phone: String,
  attending: Boolean (required),
  mealOption: String,
  notes: String,
  respondedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.rsvp_responses.createIndex({ invitationId: 1, respondedAt: -1 });
db.rsvp_responses.createIndex({ attending: 1 });
db.rsvp_responses.createIndex({ email: 1 });
```

### Example

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439014"),
  "invitationId": ObjectId("507f1f77bcf86cd799439012"),
  "guestId": ObjectId("507f1f77bcf86cd799439013"),
  "guestName": "Ahmad Wijaya",
  "email": "ahmad@example.com",
  "phone": "+6281234567890",
  "attending": true,
  "mealOption": "nasi kuning",
  "notes": "Dengan istri dan 2 anak",
  "respondedAt": ISODate("2024-01-20T15:30:00Z"),
  "createdAt": ISODate("2024-01-20T15:30:00Z")
}
```

---

## 5. Templates Collection

Menyimpan template definitions.

### Schema

```javascript
{
  _id: ObjectId,
  slug: String (unique),
  name: String,
  description: String,
  category: String,  // elegant, modern, traditional, romantic, minimalist
  thumbnail: String (URL),

  defaultColors: {
    primary: String,
    secondary: String,
    background: String
  },

  previewUrl: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Example

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439015"),
  "slug": "elegant",
  "name": "Elegant",
  "description": "Desain elegan dan klasik untuk pernikahan formal",
  "category": "elegant",
  "thumbnail": "https://cdn.undangan.link/templates/elegant.jpg",
  "defaultColors": {
    "primary": "#e91e63",
    "secondary": "#2c3e50",
    "background": "#ffffff"
  },
  "isActive": true,
  "createdAt": ISODate("2024-01-01T00:00:00Z")
}
```

---

## Database Queries Examples

### 1. Find User dengan Email

```javascript
db.users.findOne({ email: "budi@example.com" });
```

### 2. Get All Invitations for User

```javascript
db.invitations.find({ userId: ObjectId("...") }).sort({ createdAt: -1 });
```

### 3. Get Guest List for Invitation

```javascript
db.guests.find({ invitationId: ObjectId("...") });
```

### 4. Get RSVP Summary

```javascript
db.rsvp_responses.aggregate([
  { $match: { invitationId: ObjectId("...") } },
  {
    $group: {
      _id: "$attending",
      count: { $sum: 1 },
    },
  },
]);
```

### 5. Count Views

```javascript
db.invitations.updateOne({ _id: ObjectId("...") }, { $inc: { "statistics.views": 1 } });
```

### 6. Update RSVP Count

```javascript
db.invitations.updateOne({ _id: ObjectId("...") }, { $inc: { "statistics.rsvpResponses": 1, "statistics.rsvpYes": 1 } });
```

---

## Relationships

```
users (1) ──── (N) invitations
users (1) ──── (N) guests (via invitation)
invitations (1) ──── (N) guests
invitations (1) ──── (N) rsvp_responses
guests (1) ──── (1) rsvp_responses (optional)
invitations (1) ──── (1) templates
```

---

## Database Maintenance

### Backup

```bash
# Backup database
mongodump --uri "mongodb://localhost:27017/undangan"

# Restore database
mongorestore --uri "mongodb://localhost:27017" ./dump
```

### Cleanup Old Data

```javascript
// Delete unpublished invitations older than 30 days
db.invitations.deleteMany({
  published: false,
  createdAt: { $lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
});
```

### Performance Monitoring

```javascript
// Check collection sizes
db.invitations.stats();
db.guests.stats();

// Check slow queries
db.setProfilingLevel(1, { slowms: 100 });
```

---

## Security Best Practices

1. **Password Hashing** - Gunakan bcrypt
2. **Input Validation** - Sanitize semua input
3. **Access Control** - Verify userId sebelum akses data
4. **Rate Limiting** - Limit database queries
5. **Indexes** - Optimize queries dengan indexes
6. **Backups** - Regular database backups
7. **Encryption** - Encrypt sensitive data

---

## Connection String

```
mongodb://username:password@localhost:27017/undangan
mongodb+srv://username:password@cluster.mongodb.net/undangan
```

---

## Tools

- **MongoDB Compass** - GUI untuk MongoDB
- **MongoDB CLI** - Command line tools
- **Mongoose** - Node.js MongoDB driver (recommended)

---

**Last Updated**: January 17, 2026
