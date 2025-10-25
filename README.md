# Sweet Delights Cake Shop 🎂

A fully responsive e-commerce website for a cake shop built with Next.js 14, TypeScript, and modern web technologies. Features a beautiful pastel color palette, comprehensive shopping experience, and complete admin functionality.

## 🌐 Live Demo

**Production URL**: [https://agentic-501b649d.vercel.app](https://agentic-501b649d.vercel.app)

## ✨ Features

### Customer Features
- **Hero Section**: Eye-catching landing page with high-quality cake photography
- **Product Catalog**: Browse cakes by category (Birthday, Wedding, Cupcakes, Custom)
- **Advanced Search**: Find products by name or description
- **Product Details**: Detailed pages with:
  - Image gallery with thumbnails
  - Size selection
  - Customization options (frosting, filling, decorations)
  - Customer ratings and reviews
  - Ingredient lists
- **Shopping Cart**: 
  - Add/remove items
  - Adjust quantities
  - Apply discount codes (WELCOME10, SAVE20)
- **Checkout Process**: Streamlined multi-step checkout with shipping and payment
- **User Authentication**: Register, login, and manage account
- **Blog Section**: Recipes, tips, and cake decorating guides
- **Contact Page**: Form, phone, address, and Google Maps integration

### Admin Features
- **Dashboard**: Overview statistics (products, orders, revenue)
- **Product Management**: View and manage all products
- **Order Management**: Track and update order statuses
- **User Management**: View customer accounts and activity

### Technical Features
- **Responsive Design**: Mobile-first approach, works on all devices
- **Accessibility**: WCAG 2.1 AA compliant with:
  - Proper ARIA labels
  - Keyboard navigation
  - Alt text for images
  - Color contrast optimization
- **Performance**: 
  - Lazy loading images
  - Optimized build
  - Static page generation
- **Security**: 
  - JWT authentication
  - Password hashing with bcrypt
  - Secure cookie handling

## 🎨 Design

- **Color Palette**: Pastel colors (light pink, baby blue, cream)
- **Typography**: 
  - Serif font (Playfair Display) for headings
  - Sans-serif font (Inter) for body text
- **UI/UX**: Clean, intuitive navigation with smooth transitions

## 🛠️ Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: CSS Modules with CSS Variables
- **Authentication**: JWT + bcryptjs
- **State Management**: Local Storage + React Hooks
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/     # Product endpoints
│   │   └── blog/         # Blog endpoints
│   ├── components/       # Reusable components
│   ├── products/         # Product pages
│   ├── blog/            # Blog pages
│   ├── cart/            # Shopping cart
│   ├── checkout/        # Checkout process
│   ├── contact/         # Contact page
│   ├── login/           # Authentication pages
│   ├── register/        
│   ├── admin/           # Admin dashboard
│   ├── globals.css      # Global styles
│   └── layout.tsx       # Root layout
├── lib/
│   ├── types.ts         # TypeScript interfaces
│   ├── data.ts          # Mock database
│   ├── auth.ts          # Authentication utilities
│   └── cart.ts          # Cart utilities
└── public/              # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agentic-501b649d
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🧪 Testing

To test the application:

1. **Browse Products**: Visit the products page and filter by category
2. **Add to Cart**: Select a product, choose size/customizations, add to cart
3. **Apply Discount**: Use code `WELCOME10` or `SAVE20` at checkout
4. **Register Account**: Create a new user account
5. **Admin Access**: Login as admin to access dashboard (Note: In production, create admin user through API)

## 📊 Sample Data

The application includes sample data for:
- 8 Products across 4 categories
- 3 Blog posts with recipes and tips
- 2 Discount codes (WELCOME10, SAVE20)

## 🔐 Authentication

### User Registration
POST `/api/auth/register`
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

### User Login
POST `/api/auth/login`
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

## 🎯 Key Pages

- `/` - Homepage with hero and features
- `/products` - Product catalog with filtering
- `/products/[slug]` - Individual product details
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/blog` - Blog listing
- `/blog/[slug]` - Individual blog post
- `/contact` - Contact form with map
- `/login` - User login
- `/register` - User registration
- `/admin` - Admin dashboard

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Alt text for all images
- Color contrast ratios meeting WCAG AA
- Screen reader friendly
- Skip navigation links
- Focus indicators

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 968px
- Desktop: > 968px

## 🚢 Deployment

Deployed on Vercel with automatic CI/CD:

```bash
vercel deploy --prod
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email info@sweetdelights.com or visit the contact page.

---

Built with ❤️ and lots of sugar 🍰