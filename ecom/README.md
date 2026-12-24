# Ecommerce Backend (Django REST API) — Requirements & Database Structure

Specification and database schema for building a Django + Django REST Framework (DRF) backend for this ecommerce frontend.

---

## 1. Project Requirements

### Tech Stack & Packages (`requirements.txt`)
- `django`
- `djangorestframework`
- `djangorestframework-simplejwt` (for JWT-based simple auth)
- `django-cors-headers` (to allow requests from the React frontend)
- `pillow` (for image upload handling on categories, products, and banners)
- `django-filter` (for product filtering by category, price, search)

---

## 2. Functional Requirements

### A. Simple Authentication (`/api/auth/`)
- **Register**: Create a new customer account (`username` / `email`, `password`).
- **Login**: Authenticate user and return access + refresh JWT tokens (or token).
- **Profile (`Me`)**: Authenticated user can view/update their own profile.
- **Logout**: Invalidate refresh token (blacklist) or clear client token.
- **Roles**:
  - **Customer (`is_staff = False`)**: Can browse public data (categories, products, banners) and manage their own profile.
  - **Admin (`is_staff = True` / `is_superuser = True`)**: Full CRUD access to Admin APIs.

### B. Public Storefront APIs (Read-Only)
- **Home Banners**: List active banners ordered by `display_order` for the homepage slider/hero.
- **Categories**: List active categories (optionally with product count).
- **Products**:
  - List products with pagination, search (`name`, `description`), and filtering (`category`, `price` range, `is_featured`).
  - Retrieve single product details by `id` or `slug`.

### C. Admin CRUD APIs (`/api/admin/...`)
Protected by `IsAdminUser` permission (`is_staff = True`):
- **Category Management**: Create, Read, Update, Delete categories.
- **Product Management**: Create, Read, Update, Delete products (including image upload, stock, price, discount price, category assignment, active/featured flags).
- **Home Banner Management**: Create, Read, Update, Delete homepage banners (image, title, subtitle, redirect link, order, active status).
- **User Management (Optional/Basic)**: List registered users and toggle `is_active` status.

---

## 3. Database Tables Structure

### 1. `users` (Extends Django `AbstractUser` or `User`)
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `BIGINT` | Primary Key, Auto-increment |
| `username` | `VARCHAR(150)` | Unique, Not Null |
| `email` | `VARCHAR(254)` | Unique, Not Null |
| `password` | `VARCHAR(128)` | Hashed password, Not Null |
| `first_name` | `VARCHAR(150)` | Optional |
| `last_name` | `VARCHAR(150)` | Optional |
| `phone` | `VARCHAR(20)` | Optional |
| `is_staff` | `BOOLEAN` | Default `False` (`True` for Admin) |
| `is_active` | `BOOLEAN` | Default `True` |
| `date_joined` | `DATETIME` | Auto-set on creation |

---

### 2. `categories`
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `BIGINT` | Primary Key, Auto-increment |
| `name` | `VARCHAR(120)` | Unique, Not Null |
| `slug` | `VARCHAR(140)` | Unique, Indexed (auto-generated from `name`) |
| `image` | `VARCHAR(255)` | Image path (`ImageField`, optional) |
| `description` | `TEXT` | Optional |
| `is_active` | `BOOLEAN` | Default `True` |
| `created_at` | `DATETIME` | Auto-set on creation |
| `updated_at` | `DATETIME` | Auto-updated on save |

---

### 3. `products`
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `BIGINT` | Primary Key, Auto-increment |
| `category_id` | `BIGINT` | Foreign Key → `categories.id` (`ON DELETE CASCADE` or `PROTECT`) |
| `name` | `VARCHAR(200)` | Not Null |
| `slug` | `VARCHAR(220)` | Unique, Indexed |
| `description` | `TEXT` | Optional |
| `price` | `DECIMAL(10, 2)` | Not Null (`>= 0`) |
| `discount_price` | `DECIMAL(10, 2)` | Nullable (`< price` if set) |
| `stock` | `INTEGER` | Unsigned, Default `0` |
| `image` | `VARCHAR(255)` | Primary product image (`ImageField`) |
| `is_featured` | `BOOLEAN` | Default `False` |
| `is_active` | `BOOLEAN` | Default `True` |
| `created_at` | `DATETIME` | Auto-set on creation |
| `updated_at` | `DATETIME` | Auto-updated on save |

---

### 4. `home_banners`
| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `BIGINT` | Primary Key, Auto-increment |
| `title` | `VARCHAR(150)` | Not Null |
| `subtitle` | `VARCHAR(255)` | Optional |
| `image` | `VARCHAR(255)` | Banner image (`ImageField`), Not Null |
| `cta_text` | `VARCHAR(50)` | Optional (e.g., `"Shop Now"`) |
| `cta_link` | `VARCHAR(255)` | Optional (target route/URL) |
| `display_order` | `INTEGER` | Default `0` (used for sorting) |
| `is_active` | `BOOLEAN` | Default `True` |
| `created_at` | `DATETIME` | Auto-set on creation |
| `updated_at` | `DATETIME` | Auto-updated on save |

---

## 4. Relationships Summary

- **Category → Products**: One-to-Many (`1 : N`). One category can have multiple products (`products.category_id` → `categories.id`).
- **Users**: Standalone authentication table; `is_staff` separates Admin users from regular Customers.
- **Home Banners**: Standalone table for homepage hero/promotional slides.

---

## 5. API Endpoints Overview

### Auth Endpoints
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register/` | Public | Register new user |
| `POST` | `/api/auth/login/` | Public | Obtain JWT access & refresh tokens |
| `POST` | `/api/auth/refresh/` | Public | Refresh access token |
| `GET/PATCH` | `/api/auth/me/` | Authenticated | View or update current user profile |

### Public Storefront Endpoints
| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/banners/` | Public | List active home banners |
| `GET` | `/api/categories/` | Public | List active categories |
| `GET` | `/api/products/` | Public | List/filter/search active products |
| `GET` | `/api/products/<id>/` | Public | Get single product detail |

### Admin CRUD Endpoints (`IsAdminUser`)
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET`, `POST` | `/api/admin/categories/` | List all / Create category |
| `GET`, `PUT`, `PATCH`, `DELETE` | `/api/admin/categories/<id>/` | Retrieve / Update / Delete category |
| `GET`, `POST` | `/api/admin/products/` | List all / Create product |
| `GET`, `PUT`, `PATCH`, `DELETE` | `/api/admin/products/<id>/` | Retrieve / Update / Delete product |
| `GET`, `POST` | `/api/admin/banners/` | List all / Create home banner |
| `GET`, `PUT`, `PATCH`, `DELETE` | `/api/admin/banners/<id>/` | Retrieve / Update / Delete home banner |
