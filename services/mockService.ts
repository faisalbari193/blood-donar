import { User, DonationRequest, Blog, Funding, UserRole, UserStatus, BloodGroup, DonationStatus } from '../types';

// Initial Mock Data
const INITIAL_USERS: User[] = [
  { _id: '1', name: 'Admin User', email: 'admin@blood.com', role: UserRole.ADMIN, status: UserStatus.ACTIVE, bloodGroup: BloodGroup.O_POS, district: 'Dhaka', upazila: 'Savar', avatar: 'https://picsum.photos/100/100' },
  { _id: '2', name: 'John Donor', email: 'donor@blood.com', role: UserRole.DONOR, status: UserStatus.ACTIVE, bloodGroup: BloodGroup.A_POS, district: 'Dhaka', upazila: 'Mirpur', avatar: 'https://picsum.photos/101/101' },
  { _id: '3', name: 'Volunteer Vic', email: 'volunteer@blood.com', role: UserRole.VOLUNTEER, status: UserStatus.ACTIVE, bloodGroup: BloodGroup.B_NEG, district: 'Chittagong', upazila: 'Pahartali', avatar: 'https://picsum.photos/102/102' },
];

// Helper to generate random data
const random = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const districts = ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'];
const hospitals = ['Dhaka Medical College', 'Square Hospital', 'Apollo Hospital', 'United Hospital', 'General Hospital', 'City Clinic'];

const generateRequests = (): DonationRequest[] => {
  const reqs: DonationRequest[] = [];
  for (let i = 1; i <= 20; i++) {
    const status = random(Object.values(DonationStatus));
    const isCompleted = status === DonationStatus.DONE || status === DonationStatus.INPROGRESS;
    
    reqs.push({
      _id: `req-${i}`,
      requesterName: `Requester ${i}`,
      requesterEmail: `requester${i}@test.com`,
      recipientName: `Recipient ${i}`,
      recipientDistrict: random(districts),
      recipientUpazila: 'Sadar',
      hospitalName: random(hospitals),
      fullAddress: `Ward ${Math.floor(Math.random() * 50) + 1}, Room ${Math.floor(Math.random() * 200) + 1}`,
      bloodGroup: random(Object.values(BloodGroup)),
      donationDate: `2023-12-${(Math.floor(Math.random() * 28) + 1).toString().padStart(2, '0')}`,
      donationTime: `${Math.floor(Math.random() * 12) + 1}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
      requestMessage: 'Urgent blood needed for surgery. Please help if you are available.',
      status: status,
      donorName: isCompleted ? 'John Donor' : undefined,
      donorEmail: isCompleted ? 'donor@blood.com' : undefined
    });
  }
  return reqs;
};

const generateBlogs = (): Blog[] => {
  const blogs: Blog[] = [];
  const titles = [
    "Benefits of Donating Blood",
    "How to Prepare for Donation",
    "Iron Rich Foods for Donors",
    "My First Donation Experience",
    "World Blood Donor Day",
    "Can I Donate if I Smoke?",
    "Recovery Tips After Donation",
    "Blood Types Explained",
    "The Science of Hemoglobin",
    "Community Heroes: Donor Stories"
  ];

  for (let i = 1; i <= 10000; i++) {
    blogs.push({
      _id: `blog-${i}`,
      title: `${random(titles)} #${i}`,
      thumbnail: `https://picsum.photos/seed/${i}/300/200`,
      content: `<p>This is blog post number ${i}. Regular blood donation is vital for the health system. It saves lives and keeps you healthy.</p>`,
      status: i % 5 === 0 ? 'draft' : 'published' // 20% draft, 80% published
    });
  }
  return blogs;
};

const INITIAL_REQUESTS: DonationRequest[] = generateRequests();
const INITIAL_BLOGS: Blog[] = generateBlogs();

const INITIAL_FUNDS: Funding[] = [
  { _id: '301', donorName: 'John Donor', amount: 50, date: '2023-11-20' },
  { _id: '302', donorName: 'Jane Doe', amount: 100, date: '2023-11-25' }
];

// Local Storage Helper
const getStorage = <T>(key: string, initial: T): T => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : initial;
};

const setStorage = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const mockService = {
  getUsers: () => getStorage<User[]>('users', INITIAL_USERS),
  setUsers: (users: User[]) => setStorage('users', users),
  
  getRequests: () => getStorage<DonationRequest[]>('requests', INITIAL_REQUESTS),
  setRequests: (reqs: DonationRequest[]) => setStorage('requests', reqs),

  getBlogs: () => getStorage<Blog[]>('blogs', INITIAL_BLOGS),
  setBlogs: (blogs: Blog[]) => setStorage('blogs', blogs),

  getFunds: () => getStorage<Funding[]>('funds', INITIAL_FUNDS),
  setFunds: (funds: Funding[]) => setStorage('funds', funds),

  // Auth Mocks
  login: async (email: string) => {
    const users = getStorage<User[]>('users', INITIAL_USERS);
    const user = users.find(u => u.email === email);
    if (!user) throw new Error("User not found");
    if (user.status === UserStatus.BLOCKED) throw new Error("Account is blocked");
    return user;
  },

  register: async (userData: Omit<User, '_id' | 'role' | 'status'>) => {
    const users = getStorage<User[]>('users', INITIAL_USERS);
    if (users.find(u => u.email === userData.email)) throw new Error("Email already exists");
    
    const newUser: User = {
      ...userData,
      _id: Math.random().toString(36).substr(2, 9),
      role: UserRole.DONOR,
      status: UserStatus.ACTIVE
    };
    users.push(newUser);
    setStorage('users', users);
    return newUser;
  },

  // Helpers
  currentUser: (): User | null => {
    const u = localStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
  }
};