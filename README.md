# E-Commerce Web Application

Evans Eli Kumah
10211100312

## **Overview**
This project is a fully functional e-commerce web application built using **Next.js**, **MongoDB**, **Clerk** for authentication, and **Cloudinary** for image management. It includes essential functionalities like product management, user authentication, order tracking, wishlist functionality, and an admin dashboard for managing the website content.

---

## **Key Features**

### **Home Page**
1. **Header Navigation**:
   - Logo on the left.
   - Links to the Cart, Wishlist, and Account/Sign-In.
   - Header text styled in black for clear visibility.

2. **Banner**:
   - Displays an image fetched dynamically from the site settings.

3. **Collections**:
   - A section showcasing product collections, dynamically fetched from the database.

4. **Products**:
   - Display of products with images, titles, and prices.
   - Includes functionality to "Add to Cart."
   - Handles missing product images gracefully by showing a placeholder.

5. **Footer**:
   - Links to the admin panel (visible only to admins).
   - Footer text displaying the current year and site information.

---

### **Authentication**
- Powered by **Clerk**.
- Users can sign in and manage their accounts.
- Admin access is restricted to specific email addresses.

---

### **Admin Dashboard**
1. **Dashboard Overview**:
   - Displays total revenue, total orders, and total customers.
   - Includes a sales chart showing monthly performance.

2. **Collections Management**:
   - Create, update, and delete collections.
   - Add descriptions and assign products to collections.

3. **Product Management**:
   - Add new products with details like title, price, description, image, and download link.
   - Edit and delete existing products.

4. **Customer Management**:
   - View all registered customers.

5. **Site Settings**:
   - Update the banner image and other site-wide settings.

---

### **Wishlist and Cart**
- Users can add products to a wishlist or cart.
- Provides an enhanced shopping experience by letting users save products for later.

---

## **Technology Stack**

### **Front-End**
- **Next.js**: For server-side rendering and static site generation.
- **Tailwind CSS**: For responsive and modern UI design.

### **Back-End**
- **Next.js API Routes**: Handles all server-side operations.
- **MongoDB**: Database for storing products, orders, users, and collections.
- **Mongoose**: ODM for MongoDB.

### **Authentication**
- **Clerk**: User authentication and admin role management.

### **File Management**
- **Cloudinary**: For uploading and serving product images.

---

## **Directory Structure**
```
app/
├── admin/          # Admin-related pages
├── api/            # API endpoints
├── collections/    # Collection pages
├── products/       # Product pages
├── page.tsx        # Homepage
├── sign-in/        # Authentication pages
public/
├── store-logo.png  # Store logo
components/
├── ui/             # Reusable UI components
lib/
├── db.ts           # MongoDB connection
models/
├── Product.ts      # Product schema
├── Collection.ts   # Collection schema
```

---

## **Setup Instructions**

### **1. Prerequisites**
- Node.js (v16+)
- MongoDB instance
- Cloudinary account
- Clerk account

### **2. Clone the Repository**
```bash
git clone <repository_url>
cd <repository_directory>
```

### **3. Install Dependencies**
```bash
npm install
```

### **4. Configure Environment Variables**
Create a `.env.local` file and add the following:
```
MONGODB_URI=<your_mongo_uri>
CLERK_API_KEY=<your_clerk_api_key>
CLERK_FRONTEND_API=<your_clerk_frontend_api>
CLOUDINARY_CLOUD_NAME=<your_cloudinary_cloud_name>
CLOUDINARY_API_KEY=<your_cloudinary_api_key>
CLOUDINARY_API_SECRET=<your_cloudinary_api_secret>
ADMIN_EMAILS=admin@example.com,boss@example.com
```

### **5. Run the Application**
```bash
npm run dev
```
Navigate to `http://localhost:3000` in your browser.

---

## **How to Use**

### **For Users**
- Navigate through collections and products.
- Add items to cart or wishlist.
- Sign in to view order history.

### **For Admins**
- Access the admin panel via the link in the footer.
- Manage collections, products, and site settings.
- View dashboard analytics.

---

## **Future Enhancements**
- Payment integration with Stripe.
- Advanced filtering and sorting for products.
- Email notifications for orders.
- User activity analytics for admins.

---

## **Contact**
For any issues or feature requests, feel free to contact the project maintainers.

---

Enjoy managing your e-commerce store!

