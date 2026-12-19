# Umoja Community — System Design

## 1. User Stories

1. **Visitor / Prospective Member:** As a visitor, I want to browse all public communities so that I can discover groups aligned with my interests.
2. **Visitor / Prospective Member:** As a visitor, I want to search communities by name so that I can quickly find a specific hub or cohort.
3. **Visitor / Prospective Member:** As a visitor, I want to view the details of a single community by its ID so that I can learn about its purpose before joining.
4. **Registered User:** As a user, I want to create a new community with a name, description, and type so that I can organize peers around a shared topic.
5. **Community Member:** As a member, I want to join an existing community and view community posts so that I can participate in discussions.
6. **Community Admin:** As a community admin, I want to manage community details and moderate member posts so that the space remains welcoming and relevant.

## 2. Roles

| Scope | Role | Permissions |
| :--- | :--- | :--- |
| **Platform Level** | **Platform User** | Browse communities, search communities, view community details, create new communities, and join communities. |
| **Platform Level** | **Platform Admin** | Full system oversight, including suspending communities or users across the platform. |
| **Community Level** | **Member** | View community details, create posts, and comment on discussions within joined communities. |
| **Community Level** | **Admin** | Assigned automatically to the community creator; can update community settings, promote/remove members, and moderate posts. |

## 3. Entities

### 1. User
* `id` (string / ObjectId) — Unique identifier for the user.
* `name` (string) — Full display name.
* `email` (string) — Unique email address.
* `bio` (string, optional) — Short user biography.
* `skills` (string[]) — List of user skills or interests.
* `createdAt` (string / Date) — Account creation timestamp.

### 2. Community
* `id` (string / ObjectId) — Unique identifier for the community.
* `name` (string) — Display name of the community.
* `description` (string) — Summary of the community's purpose.
* `type` (string) — Visibility or category type (e.g., `public`, `private`, `hub`).
* `createdAt` (string / Date) — Community creation timestamp.

### 3. Membership
* `id` (string / ObjectId) — Unique identifier for the membership record.
* `userId` (string / ObjectId) — Reference to `User.id`.
* `communityId` (string / ObjectId) — Reference to `Community.id`.
* `role` (`'admin' | 'member'`) — Role within that specific community.
* `joinedAt` (string / Date) — Timestamp when the user joined.

### 4. Post
* `id` (string / ObjectId) — Unique identifier for the post.
* `communityId` (string / ObjectId) — Reference to `Community.id`.
* `authorId` (string / ObjectId) — Reference to `User.id`.
* `title` (string) — Post headline.
* `content` (string) — Body content of the post.
* `createdAt` (string / Date) — Post creation timestamp.

### 5. Comment
* `id` (string / ObjectId) — Unique identifier for the comment.
* `postId` (string / ObjectId) — Reference to `Post.id`.
* `authorId` (string / ObjectId) — Reference to `User.id`.
* `body` (string) — Comment text.
* `createdAt` (string / Date) — Comment creation timestamp.

## 4. API Endpoints

| Method | Endpoint | Query / Body | Success Status | Error Status | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | `?search=<term>` (optional) | `200 OK` | — | Returns all communities, optionally filtered by name (case-insensitive). |
| `GET` | `/api/communities/:id` | Path param `id` | `200 OK` | `404 Not Found` | Returns a single community by ID or throws 404 if not found. |
| `POST` | `/api/communities` | `{ name, description, type }` | `201 Created` | `400 Bad Request` | Creates and returns a new community. |
