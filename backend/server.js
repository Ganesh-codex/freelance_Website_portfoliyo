import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { Message, Service, Blog, Team, Project } from './models/Schemas.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// -------------------------------------------------------------
// SEED DATA (Auto-populates MongoDB if empty)
// -------------------------------------------------------------
const seedDatabase = async () => {
  try {
    // 1. Seed Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      const services = [
        {
          icon: 'Laptop',
          title: 'Web Development',
          description: 'Modern, responsive and high-performance websites built for startups and businesses.',
          price: 'Starting From ₹9,999',
          features: ['Responsive Design', 'Fast Performance', 'SEO Friendly', 'Modern UI']
        },
        {
          icon: 'Atom',
          title: 'React Development',
          description: 'Scalable React applications with smooth user experience and clean architecture.',
          price: 'Starting From ₹14,999',
          features: ['React.js', 'Reusable Components', 'API Integration', 'Dynamic UI']
        },
        {
          icon: 'Palette',
          title: 'UI/UX Design',
          description: 'Creative and user-focused interface designs that improve engagement and experience.',
          price: 'Custom Pricing',
          features: ['Modern Layouts', 'Mobile Friendly', 'User Experience', 'Creative Design']
        },
        {
          icon: 'ShoppingBag',
          title: 'E-commerce Websites',
          description: 'Professional online store solutions with payment integration and product management.',
          price: 'Starting From ₹24,999',
          features: ['Online Store', 'Payment Gateway', 'Responsive Design', 'Admin Dashboard']
        }
      ];
      await Service.insertMany(services);
      console.log('Services seeded successfully.');
    }

    // 2. Seed Blogs
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      const blogs = [
        {
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
          category: 'Web Development',
          title: 'Why Every Business Needs A Modern Website In 2026',
          description: 'Modern websites help businesses build trust, improve online visibility, and convert visitors into customers faster.',
          date: 'May 2026',
          readTime: '5 min read'
        },
        {
          image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop',
          category: 'React Development',
          title: 'Benefits Of React Development For Modern Startups',
          description: 'React helps businesses create fast, scalable, and highly interactive web applications with better user experience.',
          date: 'May 2026',
          readTime: '4 min read'
        },
        {
          image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop',
          category: 'UI/UX Design',
          title: 'How UI/UX Design Improves Customer Experience',
          description: 'Creative and user-friendly interfaces increase engagement, improve navigation, and grow business conversions.',
          date: 'May 2026',
          readTime: '6 min read'
        }
      ];
      await Blog.insertMany(blogs);
      console.log('Blogs seeded successfully.');
    }

    // 3. Seed Team (Auto-refresh with user's real team members)
    await Team.deleteMany({});
    const team = [
      {
        name: 'Mahesh Sharma',
        role: 'Senior Full Stack Developer',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
        description: 'Expert in full-stack architecture, designing scalable cloud services, and leading tech-stack transformations.'
      },
      {
        name: 'Kapil',
        role: 'Frontend Developer',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
        description: 'Specialized in crafting pixel-perfect, highly interactive, and responsive frontend interfaces using modern React.'
      },
      {
        name: 'Ganesh',
        role: 'Full Stack Developer',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
        description: 'Versatile engineer with expertise in seamless API integration, database management, and elegant UI implementation.'
      }
    ];
    await Team.insertMany(team);
    console.log('Team seeded successfully.');
    // 4. Seed Projects (Auto-refresh with user's real projects)
    await Project.deleteMany({});
    const projects = [
      {
        image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?q=80&w=1200&auto=format&fit=crop',
        category: 'Web App',
        title: 'Voting Hub',
        description: 'A secure, dynamic online voting application featuring real-time ballot casting, voter verification, and live graphical results reporting.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS'],
        link: 'https://voting-hub-frontend.onrender.com/'
      },
      {
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
        category: 'CA Portal',
        title: 'UP Corporate Hub',
        description: 'A comprehensive corporate auditing portal and services platform designed for Chartered Accountants, facilitating secure client consulting schedules.',
        technologies: ['React', 'CSS Modules', 'Node.js', 'Express', 'MongoDB'],
        link: 'https://up-corporate-hub-2.onrender.com/'
      },
      {
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
        category: 'SaaS Dashboard',
        title: 'Novus Financial Analytics',
        description: 'Cryptocurrency and financial asset dashboard featuring high-speed charting APIs, customizable user parameters, and secure JWT authorization frameworks.',
        technologies: ['React', 'Chart.js', 'Node.js', 'Express', 'TailwindCSS'],
        link: '#'
      }
    ];
    await Project.insertMany(projects);
    console.log('Projects seeded successfully with user portfolio.');
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};
seedDatabase();

// -------------------------------------------------------------
// PUBLIC API ENDPOINTS
// -------------------------------------------------------------

// GET /api/services
app.get('/api/services', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching services' });
  }
});

// GET /api/blog
app.get('/api/blog', async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching blogs' });
  }
});

// GET /api/team
app.get('/api/team', async (req, res) => {
  try {
    const team = await Team.find();
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching team' });
  }
});

// GET /api/projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching projects' });
  }
});

// POST /api/contact - Submit contact form query
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !phone || !service || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newMessage = new Message({ name, email, phone, service, message });
    await newMessage.save();

    res.status(201).json({ message: 'Message sent successfully!', data: newMessage });
  } catch (error) {
    res.status(500).json({ error: 'Server error saving message' });
  }
});

// -------------------------------------------------------------
// PRIVATE ADMIN API ENDPOINTS (Passcode-Protected)
// -------------------------------------------------------------

// Middleware to authorize admin requests via passcode
const authorizeAdmin = (req, res, next) => {
  const adminPasscode = process.env.ADMIN_PASSCODE || 'admin123';
  const requestPasscode = req.headers['x-admin-passcode'];

  if (!requestPasscode || requestPasscode !== adminPasscode) {
    return res.status(401).json({ error: 'Unauthorized: Invalid admin passcode' });
  }
  next();
};

// GET /api/contact - Retrieve all submissions
app.get('/api/contact', authorizeAdmin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching message list' });
  }
});

// DELETE /api/contact/:id - Delete an individual query
app.delete('/api/contact/:id', authorizeAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Message.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting message' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
