# Core Platform Design Document

## 1. User Stories
1. **As a visitor**, I want to browse and search public communities by name so that I can discover groups relevant to my interests or location.
2. **As a registered user**, I want to view detailed information about a specific community (including its type, description, and creation date) before deciding to join.
3. **As a registered user**, I want to create a new community so that I can organize members around a shared goal, hub, or interest.
4. **As a community member**, I want to join or leave a community and view posts and upcoming events inside it.
5. **As a community moderator or owner**, I want to update community details, approve membership requests, and moderate posts to keep the space safe and constructive.
6. **As a platform administrator**, I want to manage platform-wide settings, audit reported communities, and enforce community guidelines across all hubs.

## 2. Roles (Both Levels)
Roles are separated into **Platform-Level** (system-wide) and **Community-Level** (stored on the `Membership` entity so one user can hold different roles in different communities):

### Platform-Level Roles
* **Platform Admin:** Full system oversight; can suspend abusive communities, manage global categories, and resolve escalated reports.
* **User (Standard Member):** Authenticated platform account; can create communities, join communities, and manage their own profile.
* **Guest (Unauthenticated):** Read-only access to public community listings and public event summaries.

### Community-Level Roles (Scoped via Membership)
* **Owner:** Creator of the community; can edit community settings, assign moderators, and delete or transfer ownership of the community.
* **Moderator:** Trusted community leader; can approve/remove members, pin announcements, and moderate posts or events.
* **Member:** Regular participant; can create posts, comment, and RSVP to community events.

## 3. Entities (All Five, With Fields)

### 1. User
* `id` (string, PK): Unique identifier for the user.
* `name` (string): Full display name of the user.
* `email` (string, unique): Email address used for authentication and notifications.
* `passwordHash` (string): Hashed user password.
* `platformRole` (`"admin" | "user"`): System-wide privilege level.
* `createdAt` (string): ISO timestamp when the account was registered.

### 2. Community
* `id` (string, PK): Unique identifier for the community.
* `name` (string): Display name of the community.
* `description` (string): Summary of the community's purpose and focus.
* `type` (`"public" | "private" | "hub"`): Access and organizational category of the community.
* `createdAt` (string): ISO timestamp when the community was created.

### 3. Membership
* `id` (string, PK): Unique identifier for the membership record.
* `userId` (string, FK -> User.id): Reference to the participating user.
* `communityId` (string, FK -> Community.id): Reference to the community.
* `role` (`"owner" | "moderator" | "member"`): Community-specific role held by the user.
* `status` (`"active" | "pending" | "banned"`): Current membership state.
* `joinedAt` (string): ISO timestamp when the user joined.

### 4. Post
* `id` (string, PK): Unique identifier for the post.
* `communityId` (string, FK -> Community.id): Community where the post was published.
* `authorId` (string, FK -> User.id): User who authored the post.
* `title` (string): Headline of the post.
* `content` (string): Body text of the post.
* `createdAt` (string): ISO timestamp when the post was created.

### 5. Event
* `id` (string, PK): Unique identifier for the event.
* `communityId` (string, FK -> Community.id): Hosting community.
* `organizerId` (string, FK -> User.id): User organizing the event.
* `title` (string): Name of the event.
* `location` (string): Physical venue or virtual meeting link.
* `startsAt` (string): Scheduled start date and time.
* `createdAt` (string): ISO timestamp when the event was created.

## 4. API Endpoint Table

| Method | Endpoint | Description | Request Body / Query | Success Status | Error Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List all communities (supports optional name search) | Query: `?search=<term>` | `200 OK` | — |
| `GET` | `/api/communities/:id` | Retrieve a single community by ID | Param: `id` | `200 OK` | `404 Not Found` |
| `POST` | `/api/communities` | Create a new community | Body: `{ name, description, type }` | `201 Created` | `400 Bad Request` |
| `PATCH` | `/api/communities/:id` | Update an existing community's details | Param: `id`, Body: partial fields | `200 OK` | `404 Not Found` |
| `DELETE` | `/api/communities/:id` | Delete a community by ID | Param: `id` | `200 OK` | `404 Not Found` |

## 5. Non-Functional Requirements (Security Module — Stretch)
1. **Authentication & Password Storage:** All user passwords must be hashed using a slow adaptive hashing algorithm (`bcrypt` or `argon2` with salt rounds >= 10) before storage; plaintext passwords must never be logged or persisted.
2. **Role-Based Authorization (RBAC):** Every mutating endpoint (`POST`, `PATCH`, `DELETE`) must verify both a valid signed JWT and the caller's `Membership.role` or `User.platformRole` before modifying community resources.
3. **Input Validation & Rate Limiting:** All incoming request bodies and query parameters must be validated and sanitized against strict DTO schemas to prevent injection attacks, with rate limiting enforced on authentication and creation endpoints.

Verified for Week 1 submission.
