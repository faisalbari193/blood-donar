export enum UserRole {
  ADMIN = 'admin',
  DONOR = 'donor',
  VOLUNTEER = 'volunteer'
}

export enum UserStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked'
}

export enum BloodGroup {
  A_POS = 'A+',
  A_NEG = 'A-',
  B_POS = 'B+',
  B_NEG = 'B-',
  AB_POS = 'AB+',
  AB_NEG = 'AB-',
  O_POS = 'O+',
  O_NEG = 'O-'
}

export enum DonationStatus {
  PENDING = 'pending',
  INPROGRESS = 'inprogress',
  DONE = 'done',
  CANCELED = 'canceled'
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  avatar: string;
}

export interface DonationRequest {
  _id: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: DonationStatus;
  donorName?: string;
  donorEmail?: string;
}

export interface Blog {
  _id: string;
  title: string;
  thumbnail: string;
  content: string;
  status: 'draft' | 'published';
}

export interface Funding {
  _id: string;
  donorName: string;
  amount: number;
  date: string;
}
