import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { districtsAndUpazilas } from '../services/locationData';
import { DonationRequest, BloodGroup, DonationStatus, UserRole, Funding } from '../types';
import { Button, Input, Select, StatusBadge, Spinner } from '../components/Shared';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Edit, Trash2, Eye, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const DashboardHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ users: 0, requests: 0, funds: 0 });
  const [recentRequests, setRecentRequests] = useState<DonationRequest[]>([]);

  useEffect(() => {
    if (user?.role === UserRole.ADMIN || user?.role === UserRole.VOLUNTEER) {
      setStats({
        users: mockService.getUsers().filter(u => u.role === UserRole.DONOR).length,
        requests: mockService.getRequests().length,
        funds: mockService.getFunds().reduce((acc, curr) => acc + curr.amount, 0)
      });
    } else if (user?.role === UserRole.DONOR) {
      const myReqs = mockService.getRequests().filter(r => r.requesterEmail === user.email);
      setRecentRequests(myReqs.slice(0, 3));
    }
  }, [user]);

  if (!user) return <Spinner />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Welcome back, {user.name}!</h1>
      
      {/* ADMIN STATS */}
      {(user.role === UserRole.ADMIN || user.role === UserRole.VOLUNTEER) && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <h3 className="text-gray-500 text-sm font-medium">Total Donors</h3>
            <p className="text-3xl font-bold text-gray-900">{stats.users}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
             <h3 className="text-gray-500 text-sm font-medium">Total Requests</h3>
             <p className="text-3xl font-bold text-gray-900">{stats.requests}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
             <h3 className="text-gray-500 text-sm font-medium">Total Funding ($)</h3>
             <p className="text-3xl font-bold text-gray-900">{stats.funds}</p>
          </div>
        </div>
      )}

      {/* DONOR RECENT REQUESTS */}
      {user.role === UserRole.DONOR && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Donation Requests</h2>
          {recentRequests.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recipient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentRequests.map(req => (
                    <tr key={req._id}>
                      <td className="px-6 py-4 whitespace-nowrap text-black">{req.recipientName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-black">{req.recipientDistrict}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-black">{req.donationDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={req.status} /></td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link to={`/dashboard/view-request/${req._id}`} className="text-indigo-600 hover:text-indigo-900 mr-2">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4">
                <Link to="/dashboard/my-donation-requests" className="text-red-600 hover:text-red-800 font-medium">View All Requests &rarr;</Link>
              </div>
            </div>
          ) : <p className="text-gray-500">No requests found.</p>}
        </div>
      )}
    </div>
  );
};

export const ProfilePage = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const districts = Object.keys(districtsAndUpazilas).sort();
  const upazilas = formData.district ? districtsAndUpazilas[formData.district] : [];

  useEffect(() => {
    if (user) setFormData(user);
  }, [user]);

  const handleChange = (e: any) => {
    if (e.target.name === 'district') {
      setFormData({ ...formData, district: e.target.value, upazila: '' });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSave = () => {
    // In a real app, update via API
    const users = mockService.getUsers();
    const updatedUsers = users.map(u => u._id === user?._id ? { ...u, ...formData } : u);
    mockService.setUsers(updatedUsers);
    // Force reload or update context (simplified)
    localStorage.setItem('currentUser', JSON.stringify(formData));
    setIsEditing(false);
    Swal.fire({
      title: 'Success',
      text: 'Profile updated!',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      // Reload to reflect changes in layout (header avatar)
      window.location.reload();
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
        <Button onClick={() => isEditing ? handleSave() : setIsEditing(true)}>
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </div>
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-6">
          <img src={formData.avatar} alt="Profile" className="h-24 w-24 rounded-full object-cover border-4 border-gray-100 shadow-sm" />
          {isEditing && (
              <div className="flex-1 w-full">
                  <Input 
                    label="Profile Picture URL" 
                    value={formData.avatar || ''} 
                    onChange={(e) => setFormData({...formData, avatar: e.target.value})} 
                    placeholder="https://..."
                  />
                  <p className="text-xs text-gray-500 mt-1">Paste a direct image link (e.g., from ImgBB)</p>
              </div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Name" value={formData.name || ''} disabled={!isEditing} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          <Input label="Email" value={formData.email || ''} disabled={true} className="bg-gray-100 cursor-not-allowed" />
          <Select 
            name="district"
            label="District" 
            value={formData.district || ''} 
            options={districts} 
            disabled={!isEditing} 
            onChange={handleChange} 
          />
          <Select 
            name="upazila"
            label="Upazila" 
            value={formData.upazila || ''} 
            options={upazilas} 
            disabled={!isEditing || !formData.district} 
            onChange={handleChange} 
          />
          <Select label="Blood Group" value={formData.bloodGroup || ''} options={Object.values(BloodGroup)} disabled={!isEditing} onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})} />
        </div>
      </div>
    </div>
  );
};

export const CreateRequestPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    recipientName: '', recipientDistrict: '', recipientUpazila: '', hospitalName: '', 
    fullAddress: '', bloodGroup: '', donationDate: '', donationTime: '', requestMessage: ''
  });

  const districts = Object.keys(districtsAndUpazilas).sort();
  const upazilas = formData.recipientDistrict ? districtsAndUpazilas[formData.recipientDistrict] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.status === 'blocked') return Swal.fire('Error', 'Blocked users cannot create requests', 'error');
    
    const newReq = {
      ...formData,
      _id: Math.random().toString(36).substr(2, 9),
      requesterName: user!.name,
      requesterEmail: user!.email,
      status: DonationStatus.PENDING
    };

    const reqs = mockService.getRequests();
    reqs.push(newReq as DonationRequest);
    mockService.setRequests(reqs);
    
    Swal.fire('Success', 'Request created successfully!', 'success');
    navigate('/dashboard/my-donation-requests');
  };

  const handleChange = (e: any) => {
    if (e.target.name === 'recipientDistrict') {
      setFormData({ ...formData, recipientDistrict: e.target.value, recipientUpazila: '' });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-3xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Donation Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
           <Input label="Requester Name" value={user?.name} disabled />
           <Input label="Requester Email" value={user?.email} disabled />
        </div>
        <Input name="recipientName" label="Recipient Name" required onChange={handleChange} />
        <div className="grid grid-cols-2 gap-4">
            <Select 
              name="recipientDistrict" 
              label="District" 
              options={districts} 
              required 
              onChange={handleChange} 
            />
            <Select 
              name="recipientUpazila" 
              label="Upazila" 
              options={upazilas} 
              required 
              onChange={handleChange} 
              disabled={!formData.recipientDistrict}
            />
        </div>
        <Input name="hospitalName" label="Hospital Name" required onChange={handleChange} />
        <Input name="fullAddress" label="Full Address" required onChange={handleChange} />
        <Select name="bloodGroup" label="Blood Group" options={Object.values(BloodGroup)} required onChange={handleChange} />
        <div className="grid grid-cols-2 gap-4">
            <Input name="donationDate" label="Date" type="date" required onChange={handleChange} />
            <Input name="donationTime" label="Time" type="time" required onChange={handleChange} />
        </div>
        <textarea name="requestMessage" placeholder="Why do you need blood?" className="w-full border p-2 rounded" rows={3} required onChange={handleChange}></textarea>
        <Button type="submit">Request Blood</Button>
      </form>
    </div>
  );
};

export const MyRequestsPage = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const all = mockService.getRequests();
    let myReqs = all.filter(r => r.requesterEmail === user?.email);
    if (filter) myReqs = myReqs.filter(r => r.status === filter);
    setRequests(myReqs);
  }, [user, filter]);

  const handleStatusChange = (id: string, status: DonationStatus) => {
    const all = mockService.getRequests();
    const updated = all.map(r => r._id === id ? { ...r, status } : r);
    mockService.setRequests(updated);
    setRequests(updated.filter(r => r.requesterEmail === user?.email && (!filter || r.status === filter)));
    Swal.fire('Updated', `Status changed to ${status}`, 'success');
  };

  const handleDelete = (id: string) => {
    Swal.fire({ title: 'Are you sure?', icon: 'warning', showCancelButton: true }).then((res) => {
      if (res.isConfirmed) {
        const all = mockService.getRequests();
        const updated = all.filter(r => r._id !== id);
        mockService.setRequests(updated);
        setRequests(updated.filter(r => r.requesterEmail === user?.email));
        Swal.fire('Deleted', 'Request removed', 'success');
      }
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Requests</h2>
        <Select options={[{ label: 'All Status', value: '' }, ...Object.values(DonationStatus).map(s => ({ label: s, value: s }))]} value={filter} onChange={(e) => setFilter(e.target.value)} className="w-48 mb-0" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recipient</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map(req => (
              <tr key={req._id}>
                <td className="px-6 py-4 text-black">{req.recipientName}</td>
                <td className="px-6 py-4 text-black">{req.donationDate}</td>
                <td className="px-6 py-4"><StatusBadge status={req.status} className="!text-black" /></td>
                <td className="px-6 py-4 flex gap-2">
                   {req.status === DonationStatus.INPROGRESS && (
                     <>
                       <Button size="sm" variant="outline" onClick={() => handleStatusChange(req._id, DonationStatus.DONE)} className="text-xs px-2 py-1">Done</Button>
                       <Button size="sm" variant="danger" onClick={() => handleStatusChange(req._id, DonationStatus.CANCELED)} className="text-xs px-2 py-1">Cancel</Button>
                     </>
                   )}
                   <button onClick={() => handleDelete(req._id)} className="text-red-600 hover:text-red-900"><Trash2 className="h-5 w-5"/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const FundingPage = () => {
  const { user } = useAuth();
  const [funds, setFunds] = useState<Funding[]>([]);
  const [amount, setAmount] = useState('');

  useEffect(() => {
    const allFunds = mockService.getFunds();
    // Filter funds for the current user
    const myFunds = allFunds.filter(f => f.donorName === user?.name);
    setFunds(myFunds);
  }, [user]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      return Swal.fire('Error', 'Please enter a valid amount', 'error');
    }

    // Simulate SSLCommerz Redirect
    Swal.fire({
      title: 'Redirecting to SSLCommerz...',
      text: 'Please wait while we transfer you to the payment gateway.',
      icon: 'info',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      allowOutsideClick: false
    }).then(() => {
        // Simulate Payment Success
        Swal.fire({
          title: 'Payment Successful!',
          text: `You have successfully donated $${amount} via SSLCommerz.`,
          icon: 'success'
        }).then(() => {
           const newFund: Funding = {
             _id: Date.now().toString(),
             donorName: user?.name || 'Anonymous',
             amount: parseFloat(amount),
             date: new Date().toISOString().split('T')[0]
           };
           
           const allFunds = mockService.getFunds();
           const updatedFunds = [...allFunds, newFund];
           mockService.setFunds(updatedFunds);
           
           // Update local state
           setFunds([...funds, newFund]);
           setAmount('');
        });
    });
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Funding & Donations</h2>
      
      {/* Donation Form */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Make a Donation</h3>
        <form onSubmit={handlePayment} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
              placeholder="Enter amount"
              min="1"
            />
          </div>
          <Button type="submit" className="w-full sm:w-auto flex items-center justify-center">
             <CreditCard className="w-4 h-4 mr-2" /> Pay with SSLCommerz
          </Button>
        </form>
      </div>

      {/* History Table */}
      <h3 className="text-lg font-medium text-gray-900 mb-4">My Donation History</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {funds.length > 0 ? funds.map(fund => (
              <tr key={fund._id}>
                <td className="px-6 py-4 whitespace-nowrap text-black">{fund.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-black">{fund.donorName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-green-600 font-bold">${fund.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">SSLCommerz</td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No donations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
