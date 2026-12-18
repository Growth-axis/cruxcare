import logo from './images/2a2b25c9-f828-495a-b25b-7e3816729f0b.jpg'
import heroImg from './images/e12fa932-4120-43aa-963d-022cb904df6b.jpg'
import officeCleaning from './images/044f7060-38b6-4951-8190-38520abf678c.jpg'
import officeEmpty from './images/907bd5a2-e483-417a-935c-533d2d1f46d4.jpg'
import kitchen from './images/345853a1-ada2-4b37-b3cb-087e45bf77e9.jpg'
import painting from './images/277bc05a-4fa6-4f6e-a237-3783936030f1.jpg'
import landscaping from './images/d16d673e-e416-4d21-8614-d66c409f033e.jpg'
import eventVenue from './images/7d5a2450-80ec-4d48-ba6a-cd042275eeb6.jpg'
import workers from './images/8713cf5c-bf3d-4447-949f-bd7b25f51005.jpg'

export const images = { logo, heroImg, officeCleaning, officeEmpty, kitchen, painting, landscaping, eventVenue, workers }

export const navLinks = [
  { label: 'Home', to: '/', id: 'home' },
  { label: 'About Us', to: '/about', id: 'about' },
  { label: 'Our Services', to: '/services', id: 'services' },
  { label: 'Industries We Serve', to: '/industries', id: 'industries' },
  { label: 'Service Areas', to: '/service-areas', id: 'quote' },
  { label: 'Contact Us', to: '/contact', id: 'contact' },
]

// URL path -> section id on the page
export const pathToSection = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/industries': 'industries',
  '/service-areas': 'quote',
  '/quote': 'quote',
  '/contact': 'contact',
}

// image: null => styled placeholder (no church photo supplied yet)
export const services = [
  {
    title: 'Commercial Cleaning & Janitorial Services',
    image: officeEmpty,
    points: ['Office & workspace cleaning', 'Restroom sanitation', 'Floor care & trash removal', 'Scheduled janitorial plans'],
  },
  {
    title: 'Church & Ministry Facility Care',
    image: null,
    points: ['Sanctuary & fellowship halls', 'Pre/post-service cleaning', 'Classrooms & nurseries', 'Event-day support'],
  },
  {
    title: 'Residential Cleaning Services',
    image: kitchen,
    points: ['Standard & deep cleaning', 'Move-in / move-out', 'Kitchens & bathrooms', 'Recurring home care'],
  },
  {
    title: 'Specialized Cleaning Services',
    image: officeCleaning,
    points: ['Post-construction cleanup', 'Window & glass cleaning', 'Carpet & upholstery', 'Disinfection services'],
  },
  {
    title: 'Property Maintenance & Handyman Services',
    image: painting,
    points: ['Interior & exterior painting', 'Minor repairs', 'Fixture replacement', 'Preventive maintenance'],
  },
  {
    title: 'Landscaping & Grounds Maintenance',
    image: landscaping,
    points: ['Lawn mowing & edging', 'Shrub & hedge trimming', 'Seasonal clean-ups', 'Parking lot upkeep'],
  },
  {
    title: 'Event Venue Cleaning',
    image: eventVenue,
    points: ['Pre-event preparation', 'Post-event cleanup', 'Seating & stage areas', 'Waste management'],
  },
  {
    title: 'Integrated Facility Management',
    image: workers,
    points: ['Single point of contact', 'Vendor coordination', 'Inspections & reporting', 'Custom service plans'],
  },
]

export const industries = [
  'Churches and ministries',
  'Corporate offices',
  'Small & medical businesses',
  'Residential properties',
  'Apartment communities',
  'Schools & education',
  'Retail & office spaces',
  'Event venues',
  'Gyms & event centers',
  'Warehouses & industrial',
  'Commercial property management companies',
]

export const values = ['Integrity', 'Excellence', 'Reliability', 'Accountability', 'Professionalism', 'Customer satisfaction']
