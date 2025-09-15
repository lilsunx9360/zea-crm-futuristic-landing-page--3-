import React from 'react';

export enum Role {
  Owner = "Owner",
  Startup = "Startup Company",
  Manager = "Manager",
  Admin = "Administrator",
  Other = "Other"
}

export enum BusinessCategory {
  Hospitals = "Hospitals",
  Clinics = "Clinics",
  Laboratories = "Laboratories",
  EquipmentSuppliers = "Equipment Suppliers",
  Pharma = "Pharma Suppliers & Retailers",
  Wellness = "Wellness Centers",
  Ambulance = "Ambulance Services",
  WasteManagement = "Medical Waste Management",
  StaffOnboarding = "Staff Onboarding Automation"
}

export interface ServiceCategory {
  name: string;
  // FIX: Renamed 'videoUrl' to 'videoId' to match the property being used in the components.
  videoId: string;
  videoType?: 'youtube' | 'mp4';
  heading: string;
  points: React.ReactNode[];
}