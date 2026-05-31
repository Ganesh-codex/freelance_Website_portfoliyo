import mongoose from 'mongoose';

// 1. Message (Contact Submissions) Schema
const messageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  service: {
    type: String,
    required: true,
    enum: ['Web Development', 'React Development', 'UI/UX Design', 'E-commerce Website']
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 2. Service Schema
const serviceSchema = new mongoose.Schema({
  icon: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  features: {
    type: [String],
    default: []
  }
});

// 3. Blog Schema
const blogSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  readTime: {
    type: String,
    required: true
  }
});

// 4. Team Schema
const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});

// 5. Project Schema
const projectSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  technologies: {
    type: [String],
    default: []
  },
  link: {
    type: String,
    default: '#'
  }
});

export const Message = mongoose.model('Message', messageSchema);
export const Service = mongoose.model('Service', serviceSchema);
export const Blog = mongoose.model('Blog', blogSchema);
export const Team = mongoose.model('Team', teamSchema);
export const Project = mongoose.model('Project', projectSchema);
