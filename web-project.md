## Project Overview

**BlogSphere** is a dynamic blogging platform with:

- **Admin Dashboard** for content and user management
- **Public Blogging Interface** for readers and community engagement
- **Client-Server Architecture** with separate repositories and deployments

---

## Tech Stack

- **Frontend**: React + TypeScript (Vite base already created)
- **Backend**: Next.js
- **Database**: SQL Server (Code-first migrations)
- **API Documentation**: Swagger

---

## Core Modules to Build

### 1. **Dashboard**

- Display statistics/charts showing:

- Total posts count
- Total categories count
- Total users count
- Total active roles count

### 2. **Content Management**

#### Posts (CRUD)

- List view with columns: ID, Title, Category, Author, Date, Status, Actions
- Create button → Dialog form to add new post
- Edit button → Pre-fill dialog with existing data, update on save
- Delete button → Confirmation dialog before deletion

#### Categories (CRUD)

- List view with columns: ID, Category, Is Deleted, Date, Created By, Actions
- Same CRUD flow as Posts (Create/Edit/Delete dialogs)

#### Series (CRUD)

- List view with columns: ID, Series Name, Description, Status, Actions
- Same CRUD flow as Posts

### 3. **System Management**

#### Users (CRUD)

- List view with columns: ID, Username, Email, Role, Status, Actions
- Same CRUD flow as Posts

#### Roles (CRUD)

- List view with columns: ID, Role Name, Permissions, Status, Actions
- Same CRUD flow as Posts

---

## UI/UX Standards

### Layout

- **Sidebar Navigation** (collapsible/expandable)

- Home
- Dashboard
- Content (Posts, Categories, Series)
- System (Users, Roles)

- **Header** with:

- Logo/Brand name
- Search bar
- User profile dropdown
- Settings

### List Pages Pattern

- **Search bar** at the top
- **Create button** (top right)
- **Table** with sortable columns
- **Action buttons**: Edit (blue), Delete (red)
- **Filters/Status indicators** (Active/Deleted)
- **Pagination** (bottom)

### Dialogs

- **Create Dialog**: Empty form fields + "Create" button
- **Edit Dialog**: Pre-filled fields + "Update" button
- **Delete Dialog**: Confirmation message + red "Delete" confirmation button + "Cancel" button

---

## API Endpoints Required

### Posts

- `GET /api/posts` - List all posts
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Categories

- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Series

- `GET /api/series` - List all series
- `POST /api/series` - Create series
- `PUT /api/series/:id` - Update series
- `DELETE /api/series/:id` - Delete series

### Users

- `GET /api/users` - List all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Roles

- `GET /api/roles` - List all roles
- `POST /api/roles` - Create role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

---

## Database Schema (Code-First)

### Tables Required

1. **Users** - id, username, email, password, created_at, updated_at, deleted_at
2. **Roles** - id, name, description, created_at, updated_at
3. **Categories** - id, name, description, is_deleted, created_by, created_at, updated_at
4. **Series** - id, name, description, status, created_at, updated_at
5. **Posts** - id, title, content, category_id, series_id, author_id, status, created_at, updated_at, deleted_at

---

## Build Priority

1. **Backend Setup** → Database models + migrations + API endpoints
2. **Frontend Layout** → Sidebar navigation + main layout
3. **Dashboard Page** → Charts/statistics
4. **Categories Module** → Complete CRUD with dialogs
5. **Posts Module** → Complete CRUD with dialogs
6. **Series Module** → Complete CRUD with dialogs
7. **Users Module** → Complete CRUD with dialogs
8. **Roles Module** → Complete CRUD with dialogs
9. **API Documentation** → Swagger setup

---

## Key Requirements

✅ Each module must have: Create, Read (list), Update, Edit, Delete operations
✅ Dialog forms for all CRUD operations
✅ Search/Filter functionality on list pages
✅ Status indicators (Active/Deleted)
✅ Responsive design (mobile-friendly)
✅ Error handling and validation
✅ Pagination on list views

---

This guideline provides the minimal viable scope. Build systematically through each module following the CRUD pattern established.
