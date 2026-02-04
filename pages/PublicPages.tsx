import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { districtsAndUpazilas } from '../services/locationData';
import { DonationRequest, BloodGroup, Blog, DonationStatus } from '../types';
import { Button, Input, Select, StatusBadge, Spinner } from '../components/Shared';
import { Search, MapPin, Calendar, Clock, Heart } from 'lucide-react';
import Swal from 'sweetalert2';

// --- HOME PAGE ---
export const HomePage = () => {
  return (
    <div>
      {/* Hero Banner */}
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-gray-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Donate Blood</span>{' '}
                  <span className="block text-red-600 xl:inline">Save a Life</span>
                </h1>
                <p className="mt-3 text-base text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Join our community of heroes. Your simple act of kindness can give someone a second chance at life.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link to="/register" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 md:py-4 md:text-lg">
                      Join as a Donor
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Link to="/search" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 md:py-4 md:text-lg">
                      Search Donors
                    </Link>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Blood Donation" />
        </div>
      </div>

      {/* Featured Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">Why Donate?</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Be a Hero in Someone's Life
            </p>
          </div>
          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              {[
                { title: "Save Lives", text: "One pint of blood can save up to three lives." },
                { title: "Free Health Checkup", text: "Get a mini-physical checkup before every donation." },
                { title: "Community Impact", text: "Strengthen your community by helping neighbors in need." }
              ].map((feature, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-red-500 text-white">
                    <Heart className="h-6 w-6" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.title}</p>
                  <p className="mt-2 ml-16 text-base text-gray-500">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
           <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">Contact Us</h2>
           <form className="grid grid-cols-1 gap-y-6">
             <Input placeholder="Name" />
             <Input placeholder="Email" type="email" />
             <textarea className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md" placeholder="Message" rows={4}></textarea>
             <Button>Send Message</Button>
           </form>
        </div>
      </div>
    </div>
  );
};

// --- AUTH PAGES ---
export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email);
      Swal.fire('Success', 'Logged in successfully!', 'success');
      navigate('/dashboard');
    } catch (err: any) {
      Swal.fire('Error', err.message || 'Login failed', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div><h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2></div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <Input label="Email address" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Password" type="password" required defaultValue="password" />
          <Button type="submit" className="w-full">Sign in</Button>
          <div className="text-center">
            <Link to="/register" className="font-medium text-red-600 hover:text-red-500">Don't have an account? Register</Link>
          </div>
        </form>

        {/* Demo Credentials Section */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-md p-4">
          <h3 className="text-sm font-medium text-blue-800 mb-3">Demo Credentials (Click to fill)</h3>
          <div className="space-y-2 text-sm text-blue-700">
            <div className="flex justify-between items-center cursor-pointer hover:bg-blue-100 p-2 rounded transition-colors" onClick={() => setEmail('admin@blood.com')}>
              <span className="font-semibold">Admin:</span>
              <span className="font-mono">admin@blood.com</span>
            </div>
            <div className="flex justify-between items-center cursor-pointer hover:bg-blue-100 p-2 rounded transition-colors" onClick={() => setEmail('volunteer@blood.com')}>
              <span className="font-semibold">Volunteer:</span>
              <span className="font-mono">volunteer@blood.com</span>
            </div>
             <div className="flex justify-between items-center cursor-pointer hover:bg-blue-100 p-2 rounded transition-colors" onClick={() => setEmail('donor@blood.com')}>
              <span className="font-semibold">Donor:</span>
              <span className="font-mono">donor@blood.com</span>
            </div>
            <p className="mt-2 text-xs text-gray-500 italic border-t border-blue-200 pt-2">Password: Any value (e.g., "password")</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', bloodGroup: '', district: '', upazila: '', avatar: 'https://picsum.photos/100/100' });

  const districts = Object.keys(districtsAndUpazilas).sort();
  const upazilas = formData.district ? districtsAndUpazilas[formData.district] : [];

  const handleChange = (e: any) => {
    if (e.target.name === 'district') {
      setFormData({ ...formData, district: e.target.value, upazila: '' });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) return Swal.fire('Error', 'Passwords do not match', 'error');
    try {
      await register(formData);
      Swal.fire('Success', 'Registration successful!', 'success');
      navigate('/');
    } catch (err: any) {
      Swal.fire('Error', err.message, 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">Register as a Donor</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" label="Name" required onChange={handleChange} />
          <Input name="email" label="Email" type="email" required onChange={handleChange} />
          <div className="grid grid-cols-2 gap-4">
            <Select name="bloodGroup" label="Blood Group" options={Object.values(BloodGroup)} required onChange={handleChange} />
            <Select 
              name="district" 
              label="District" 
              options={districts} 
              value={formData.district}
              required 
              onChange={handleChange} 
            />
          </div>
          <Select 
            name="upazila" 
            label="Upazila" 
            options={upazilas} 
            value={formData.upazila}
            required 
            onChange={handleChange} 
            disabled={!formData.district}
          />
          <Input name="password" label="Password" type="password" required onChange={handleChange} />
          <Input name="confirmPassword" label="Confirm Password" type="password" required onChange={handleChange} />
          <Button type="submit" className="w-full">Register</Button>
        </form>
      </div>
    </div>
  );
};

// --- FUNCTIONAL PAGES ---

export const SearchPage = () => {
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [criteria, setCriteria] = useState({ bloodGroup: '', district: '', upazila: '' });

  const districts = Object.keys(districtsAndUpazilas).sort();
  const upazilas = criteria.district ? districtsAndUpazilas[criteria.district] : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const users = mockService.getUsers().filter(u => 
      u.role === 'donor' &&
      (!criteria.bloodGroup || u.bloodGroup === criteria.bloodGroup) &&
      (!criteria.district || u.district === criteria.district) &&
      (!criteria.upazila || u.upazila === criteria.upazila)
    );
    setResults(users);
  };

  const handleCriteriaChange = (e: any) => {
      if (e.target.name === 'district') {
          setCriteria({ ...criteria, district: e.target.value, upazila: '' });
      } else {
          setCriteria({ ...criteria, [e.target.name]: e.target.value });
      }
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Search Donors</h2>
      <form onSubmit={handleSearch} className="bg-white p-6 shadow rounded-lg mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <Select name="bloodGroup" label="Blood Group" options={Object.values(BloodGroup)} onChange={handleCriteriaChange} />
        <Select name="district" label="District" options={districts} onChange={handleCriteriaChange} />
        <Select name="upazila" label="Upazila" options={upazilas} onChange={handleCriteriaChange} disabled={!criteria.district} />
        <div className="flex items-end mb-4"><Button type="submit" className="w-full">Search</Button></div>
      </form>

      {searched && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.length > 0 ? results.map(donor => (
            <div key={donor._id} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5 flex items-center">
                <img className="h-16 w-16 rounded-full" src={donor.avatar} alt="" />
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">{donor.name}</h3>
                  <p className="text-sm text-gray-500">{donor.district}, {donor.upazila}</p>
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                    {donor.bloodGroup}
                  </span>
                </div>
              </div>
            </div>
          )) : <p className="text-gray-500">No donors found matching criteria.</p>}
        </div>
      )}
    </div>
  );
};

export const DonationRequestsPage = () => {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Only pending requests for public
    const all = mockService.getRequests();
    setRequests(all.filter(r => r.status === DonationStatus.PENDING));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Pending Donation Requests</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map(req => (
          <div key={req._id} className="bg-white overflow-hidden shadow rounded-lg border-l-4 border-red-500">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">{req.recipientName}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> {req.recipientDistrict}, {req.recipientUpazila}</p>
                <p className="flex items-center"><Calendar className="h-4 w-4 mr-2" /> {req.donationDate}</p>
                <p className="flex items-center"><Clock className="h-4 w-4 mr-2" /> {req.donationTime}</p>
                <p className="font-bold text-red-600">Group: {req.bloodGroup}</p>
              </div>
              <div className="mt-4">
                <Button onClick={() => navigate(`/donation-request/${req._id}`)} className="w-full">View Details</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RequestDetailsPage = () => {
  // NOTE: Simple implementation assuming URL param handling in a real app, 
  // here hardcoded to mock finding an ID or just redirecting if not found.
  // In a real router setup, we'd use useParams().
  const { user } = useAuth();
  const navigate = useNavigate();
  // Simplified for this demo: just grabbing the first pending request
  const request = mockService.getRequests().find(r => r.status === DonationStatus.PENDING); 

  const handleDonate = () => {
    if (!request) return;
    Swal.fire({
      title: 'Confirm Donation?',
      text: `Are you sure you want to donate to ${request.recipientName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, I will donate!'
    }).then((result) => {
      if (result.isConfirmed) {
        // Logic to update request status
        const all = mockService.getRequests();
        const updated = all.map(r => r._id === request._id ? { ...r, status: DonationStatus.INPROGRESS, donorName: user?.name, donorEmail: user?.email } : r);
        mockService.setRequests(updated);
        Swal.fire('Thank You!', 'Status updated to In Progress.', 'success');
        navigate('/dashboard');
      }
    });
  };

  if (!user) {
    // Protected Route Logic handled here or in router wrapper
    return <div className="p-10 text-center"><p>Please log in to view details.</p><Link to="/login" className="text-red-600 underline">Login</Link></div>;
  }

  if (!request) return <div className="p-10 text-center">Request not found or invalid.</div>;

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Donation Request Details</h3>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Recipient</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{request.recipientName}</dd></div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Hospital</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{request.hospitalName}</dd></div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Address</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{request.fullAddress}, {request.recipientUpazila}, {request.recipientDistrict}</dd></div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6"><dt className="text-sm font-medium text-gray-500">Message</dt><dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{request.requestMessage}</dd></div>
          </dl>
        </div>
        <div className="px-4 py-5 sm:px-6">
          <Button onClick={handleDonate} className="w-full">Donate Now</Button>
        </div>
      </div>
    </div>
  );
};

export const BlogsPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  useEffect(() => {
    setBlogs(mockService.getBlogs().filter(b => b.status === 'published'));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Health Blog</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map(blog => (
          <div key={blog._id} className="bg-white shadow rounded-lg overflow-hidden">
             <img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover"/>
             <div className="p-6">
               <h3 className="text-xl font-bold text-gray-900 mb-2">{blog.title}</h3>
               <div className="text-gray-600 line-clamp-3" dangerouslySetInnerHTML={{ __html: blog.content }} />
               <button className="mt-4 text-red-600 font-semibold hover:text-red-800">Read More</button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};