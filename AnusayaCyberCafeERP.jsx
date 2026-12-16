import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  LayoutDashboard, Users, UserPlus, FileText, Globe, Settings, IndianRupee,
  ShieldCheck, Clock, Receipt, PieChart as PieChartIcon, BarChart3,
  Search, QrCode, Database, Lock, Sun, Moon, Menu, X,
  CheckCircle2, AlertCircle, ExternalLink, Plus, Download,
  Upload, Printer, Eye, Building2,
  RefreshCw, ChevronRight, ChevronLeft,
  ShieldAlert, Wallet, Check
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================================
// 1. MULTI-LANGUAGE DICTIONARY (HINDI PRIMARY, ENGLISH, MARATHI)
// ============================================================================
const TRANSLATIONS = {
  hi: {
    brand: 'अनसूया साइबर कैफे',
    subtitle: 'बेलोना, नागपुर | सरकारी सेवा एवं सीएससी केंद्र',
    dashboard: 'मुख्य डैशबोर्ड',
    customers: 'ग्राहक सूची',
    newCustomer: 'नया ग्राहक पंजीकरण',
    applications: 'आवेदन प्रबंधन',
    govtServices: 'सरकारी सेवाएं (169)',
    serviceMgmt: 'सेवा प्रबंधन (Owner)',
    priceMgmt: 'मूल्य निर्धारण (Owner)',
    employees: 'कर्मचारी प्रबंधन',
    attendance: 'उपस्थिति एवं शिफ्ट',
    payments: 'भुगतान एवं रसीद',
    expenses: 'खर्च प्रबंधन',
    accounting: 'लेखांकन एवं लाभ-हानि',
    reports: 'रिपोर्ट और विश्लेषण',
    tracking: 'ग्राहक ट्रैकिंग पोर्टल',
    crowdMgmt: 'QR चेक-इन / लाइव भीड़',
    backup: 'बैकअप और रीस्टोअर',
    auditLogs: 'सुरक्षा और ऑडिट लॉग',
    settings: 'सिस्टम सेटिंग्स',
    totalCustomers: 'कुल ग्राहक',
    todayApps: 'आज के आवेदन',
    pendingApps: 'लंबित आवेदन',
    completedApps: 'पूर्ण आवेदन',
    todayRevenue: 'आज की आय',
    cashInHand: 'नकद शेष (Cash)',
    upiCollection: 'UPI संग्रह',
    netProfit: 'शुद्ध परिचालन आय',
    advanceHeld: 'अग्रिम राशि (Advance)',
    searchPlaceholder: 'सेवा, ग्राहक, मोबाइल या ट्रैकिंग ID खोजें...',
    restrictedAccess: 'अनुमति अस्वीकृत: यह मॉड्यूल केवल मालिक के लिए है।'
  },
  en: {
    brand: 'ANUSAYA CYBER CAFE',
    subtitle: 'Belona, Nagpur | Maha e-Seva & Digital Kendra',
    dashboard: 'Owner Dashboard',
    customers: 'Customers CRM',
    newCustomer: 'New Customer',
    applications: 'Applications',
    govtServices: 'Govt Services (169)',
    serviceMgmt: 'Service Management',
    priceMgmt: 'Price Management',
    employees: 'Employees & RBAC',
    attendance: 'Attendance & Shifts',
    payments: 'Payments & Receipts',
    expenses: 'Expenses',
    accounting: 'Accounting & P&L',
    reports: 'Reports & Analytics',
    tracking: 'Customer Tracking',
    crowdMgmt: 'QR Check-in & Crowd',
    backup: 'Backup & Restore',
    auditLogs: 'Security & Audit Logs',
    settings: 'System Settings',
    totalCustomers: 'Total Customers',
    todayApps: "Today's Applications",
    pendingApps: 'Pending Applications',
    completedApps: 'Completed Applications',
    todayRevenue: "Today's Revenue",
    cashInHand: 'Cash in Hand',
    upiCollection: 'UPI Collection',
    netProfit: 'Net Operating Income',
    advanceHeld: 'Advance Held (Liability)',
    searchPlaceholder: 'Search service, customer, mobile, or tracking ID...',
    restrictedAccess: 'Access Denied: This module is restricted to Owner only.'
  },
  mr: {
    brand: 'अनसूया सायबर कॅफे',
    subtitle: 'बेलोना, नागपूर | महा ई-सेवा व डिजिटल केंद्र',
    dashboard: 'मुख्य डॅशबोर्ड',
    customers: 'ग्राहक यादी',
    newCustomer: 'नवीन ग्राहक नोंदणी',
    applications: 'अर्ज व्यवस्थापन',
    govtServices: 'शासकीय सेवा (169)',
    serviceMgmt: 'सेवा व्यवस्थापन (Owner)',
    priceMgmt: 'दर नियंत्रण (Owner)',
    employees: 'कर्मचारी व्यवस्थापन',
    attendance: 'हजेरी आणि शिफ्ट',
    payments: 'पेमेंट आणि पावती',
    expenses: 'खर्च व्यवस्थापन',
    accounting: 'लेखा आणि नफा-तोटा',
    reports: 'अहवाल आणि विश्लेषण',
    tracking: 'ग्राहक ट्रॅकिंग पोर्टल',
    crowdMgmt: 'QR चेक-इन / गर्दी स्थिती',
    backup: 'बॅकअप आणि रिस्टोअर',
    auditLogs: 'सुरक्षा आणि ऑडिट लॉग',
    settings: 'सिस्टम सेटिंग्ज',
    totalCustomers: 'एकूण ग्राहक',
    todayApps: 'आजचे अर्ज',
    pendingApps: 'प्रलंबित अर्ज',
    completedApps: 'पूर्ण झालेले अर्ज',
    todayRevenue: 'आजचे उत्पन्न',
    cashInHand: 'हातातील रोख (Cash)',
    upiCollection: 'UPI संकलन',
    netProfit: 'निव्वळ उत्पन्न',
    advanceHeld: 'आगाऊ रक्कम (Advance)',
    searchPlaceholder: 'सेवा, ग्राहक, मोबाईल किंवा ट्रॅकिंग ID शोधा...',
    restrictedAccess: 'परवानगी नाकारली: हे मॉड्यूल केवळ मालकासाठी आहे.'
  }
};

// ============================================================================
// 2. VERIFIED GOVERNMENT PORTALS & EXACT 169 SERVICES CATALOGUE BUILDER
// ============================================================================
const VERIFIED_PORTALS = {
  AAPLE_SARKAR: 'https://aaplesarkar.mahaonline.gov.in/',
  MAHABHULEKH: 'https://bhulekh.mahabhumi.gov.in/',
  MAHADB_T: 'https://mahadbt.maharashtra.gov.in/',
  PARIVAHAN: 'https://parivahan.gov.in/',
  MAHA_LABOUR: 'https://mahakamgar.maharashtra.gov.in/',
  MAHA_ROJGAR: 'https://rojgar.mahaswayam.gov.in/',
  MAHA_MUNCIPAL: 'https://mahadma.maharashtra.gov.in/',
  MAHA_ELEC: 'https://wss.mahadiscom.in/',
  MPSC: 'https://mpsc.gov.in/',
  UIDAI: 'https://myaadhaar.uidai.gov.in/',
  NSDL_PAN: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
  UTIITSL_PAN: 'https://www.pan.utiitsl.com/',
  PASSPORT: 'https://www.passportindia.gov.in/',
  NVSP_VOTER: 'https://voters.eci.gov.in/',
  DIGILOCKER: 'https://www.digilocker.gov.in/',
  UMANG: 'https://web.umang.gov.in/',
  NSP: 'https://scholarships.gov.in/',
  PMKISAN: 'https://pmkisan.gov.in/',
  PMFBY: 'https://pmfby.gov.in/',
  AYUSHMAN: 'https://beneficiary.nha.gov.in/',
  ABHA: 'https://abha.abdm.gov.in/',
  ESHRAM: 'https://eshram.gov.in/',
  EPFO: 'https://unifiedportal-mem.epfindia.gov.in/',
  ESIC: 'https://www.esic.gov.in/',
  NCS: 'https://www.ncs.gov.in/',
  SSC: 'https://ssc.gov.in/',
  UPSC: 'https://upsconline.nic.in/',
  RRB: 'https://www.rrbapply.gov.in/',
  IBPS: 'https://www.ibps.in/',
  INDIAPOST: 'https://indiapostgdsonline.gov.in/',
  NTA: 'https://nta.ac.in/',
  CBSE: 'https://www.cbse.gov.in/',
  INCOMETAX: 'https://www.incometax.gov.in/',
  GST: 'https://www.gst.gov.in/',
  UDYAM: 'https://udyamregistration.gov.in/',
  FSSAI: 'https://foscos.fssai.gov.in/',
  GEM: 'https://gem.gov.in/',
  PMAY: 'https://pmaymis.gov.in/',
  PMVISHWAKARMA: 'https://pmvishwakarma.gov.in/',
  PMSVANIDHI: 'https://pmsvanidhi.mohua.gov.in/',
  NPS: 'https://enps.nsdl.com/',
  JEEVANPRAMAAN: 'https://jeevanpramaan.gov.in/'
};

function buildInitial169Services() {
  const rawCatalog = [
    // --- MAHARASHTRA GOVERNMENT SERVICES (85 SERVICES) ---
    ['Caste Certificate (SC/ST/OBC/VJNT)', 'जाति प्रमाण पत्र (महाराष्ट्र)', 'जातीचा दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, School LC, Father Caste Proof, Ration Card, Affidavit', 35, 65, 10, 10, 30, '15-21 Working Days'],
    ['Caste Validity Certificate (BARTI/TRTI)', 'जाति वैधता प्रमाण पत्र', 'जात पडताळणी प्रमाणपत्र', 'Certificates', 'Social Justice', 'Maharashtra Government', 'Social Justice & Special Assistance Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Caste Certificate, Pre-1950/1967 Lineage Proof, Form 15A/16, Affidavit', 0, 120, 20, 20, 40, '30-45 Working Days'],
    ['Non-Creamy Layer Certificate (NCL)', 'नॉन-क्रीमी लेयर प्रमाण पत्र', 'नॉन-क्रीमी लेयर प्रमाणपत्र', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Caste Certificate, 3 Years Income Proof, Aadhaar, Ration Card', 35, 65, 10, 10, 30, '15 Working Days'],
    ['Income Certificate (1 Year)', 'आय प्रमाण पत्र (1 वर्ष)', 'उत्पन्नाचा दाखला (१ वर्ष)', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Ration Card, Talathi Income Report / Salary Slip', 35, 45, 5, 5, 20, '7-15 Working Days'],
    ['Income Certificate (3 Years)', 'आय प्रमाण पत्र (3 वर्ष)', 'उत्पन्नाचा दाखला (३ वर्ष)', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Ration Card, 3-Year Talathi Report / ITR', 35, 55, 10, 5, 25, '7-15 Working Days'],
    ['Age, Nationality and Domicile Certificate', 'आयु, राष्ट्रीयता और अधिवास प्रमाण पत्र', 'वय, राष्ट्रीयत्व आणि अधिवास प्रमाणपत्र', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, School LC / Birth Certificate, 15-Year Residence Proof', 35, 65, 10, 10, 30, '15 Working Days'],
    ['Temporary Residence Certificate', 'अस्थायी निवास प्रमाण पत्र', 'तात्पुरता रहिवासी दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Electricity Bill / Rent Agreement, Gram Panchayat NOC', 35, 45, 5, 5, 20, '7 Working Days'],
    ['EWS Eligibility Certificate (Maharashtra)', 'ईडब्ल्यूएस पात्रता प्रमाण पत्र', 'आर्थिकदृष्ट्या दुर्बल घटक (EWS) दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Income Certificate (<8 Lakh), Property/Land Proof, LC', 35, 75, 10, 10, 30, '15 Working Days'],
    ['Senior Citizen Certificate', 'वरिष्ठ नागरिक प्रमाण पत्र', 'ज्येष्ठ नागरिक प्रमाणपत्र', 'Certificates', 'Social Justice', 'Maharashtra Government', 'Revenue / Social Justice Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Age Proof (65+ Years), Passport Photo', 35, 45, 5, 5, 20, '7 Working Days'],
    ['Solvency Certificate', 'शोधन क्षमता प्रमाण पत्र', 'पत प्रमाणपत्र (Solvency)', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, '7/12 Extract, Valuation Report, Aadhaar, Bank Statement', 35, 115, 15, 15, 40, '15-30 Working Days'],
    ['Certified Copy of Revenue Records', 'राजस्व अभिलेख की प्रमाणित प्रति', 'महसूल अभिलेखाची प्रमाणित प्रत', 'Land Records', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Application Form, Survey/Gat Number, Aadhaar', 35, 45, 10, 5, 15, '7 Working Days'],
    ['Small Land Holder (Alpabhudharak) Certificate', 'अल्पभूधारक किसान प्रमाण पत्र', 'अल्पभूधारक शेतकरी दाखला', 'Agriculture', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, '7/12 Extract, 8A Extract, Aadhaar, Ration Card', 35, 45, 5, 5, 20, '7-15 Working Days'],
    ['Agriculturist (Shetkari) Certificate', 'किसान प्रमाण पत्र', 'शेतकरी असल्याचा दाखला', 'Agriculture', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, '7/12 Extract, 8A Extract, Ferfar, Aadhaar', 35, 55, 10, 5, 25, '15 Working Days'],
    ['Landless Labourer Certificate', 'भूमिहीन मजदूर प्रमाण पत्र', 'भूमिहीन शेतमजूर दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Talathi Report, Ration Card, Aadhaar, Gramsevak Certificate', 35, 45, 5, 5, 20, '7-15 Working Days'],
    ['Project Affected Person (PAP) Certificate', 'प्रकल्पग्रस्त प्रमाण पत्र', 'प्रकल्पग्रस्त दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'District Collector / Rehabilitation Office', VERIFIED_PORTALS.AAPLE_SARKAR, 'Land Acquisition Award Copy, 7/12, Aadhaar, Ration Card', 35, 85, 15, 10, 35, '30 Working Days'],
    ['Earthquake Affected Certificate', 'भूकंपग्रस्त प्रमाण पत्र', 'भूकंपग्रस्त दाखला', 'Certificates', 'Revenue', 'Maharashtra Government', 'Revenue Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Tahsil Panchama Record, Aadhaar, Ration Card', 35, 65, 10, 10, 20, '21 Working Days'],
    ['Freedom Fighter Nominee Certificate', 'स्वतंत्रता सेनानी नामित प्रमाण पत्र', 'स्वातंत्र्यसैनिक नामनिर्देशित प्रमाणपत्र', 'Certificates', 'Revenue', 'Maharashtra Government', 'District Collector Office', VERIFIED_PORTALS.AAPLE_SARKAR, 'Tamrapatra / Sanmanpatra, Affidavit, Aadhaar', 35, 65, 10, 10, 20, '21 Working Days'],
    ['Digitally Signed 7/12 Extract (Satbara)', 'डिजिटल हस्ताक्षरित 7/12 उतारा', 'डिजिटल स्वाक्षरीत ७/१२ उतारा', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'District, Taluka, Village, Survey / Gat Number', 15, 20, 5, 0, 10, 'Instant'],
    ['Digitally Signed 8A Extract (Khate Utara)', 'डिजिटल हस्ताक्षरित 8A उतारा', 'डिजिटल स्वाक्षरीत ८अ उतारा', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'District, Taluka, Village, Khata Number', 15, 20, 5, 0, 10, 'Instant'],
    ['Digitally Signed Property Card (Malmatta Patrak)', 'डिजिटल प्रॉपर्टी कार्ड', 'डिजिटल मालमत्ता पत्रक', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'City Survey Office, CTS Number, Ward', 15, 25, 5, 0, 10, 'Instant'],
    ['Online Mutation Application (e-Ferfar)', 'ऑनलाइन नामांतरण आवेदन (ई-फेरफार)', 'ऑनलाईन फेरफार अर्ज (e-Ferfar)', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'Registered Sale/Gift Deed, 7/12, Aadhaar, Death Cert (if Heirship)', 0, 100, 15, 15, 50, '15-30 Working Days'],
    ['Land Record Name/Area Correction (e-Chawadi)', 'भूमि अभिलेख सुधार आवेदन', 'सातबारा दुरुस्ती अर्ज (e-Chawadi)', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'Old 7/12, Ferfar Copy, Aadhaar, Proof of Error', 0, 80, 10, 10, 30, '15-30 Working Days'],
    ['Digital Bhu-Naksha (Cadastral Map)', 'डिजिटल भू-नक्शा डाउनलोड', 'डिजिटल भू-नकाशा (Bhu-Naksha)', 'Land Records', 'Mahabhulekh', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, 'Village, Gat / Survey Number', 0, 25, 10, 0, 10, 'Instant'],
    ['Birth Certificate (Aaple Sarkar / CRS)', 'जन्म प्रमाण पत्र', 'जन्म दाखला नोंदणी / प्रत', 'Certificates', 'Health & Local Body', 'Maharashtra Government', 'Public Health Dept / Gram Panchayat / Municipal', VERIFIED_PORTALS.AAPLE_SARKAR, 'Hospital Discharge Summary, Parents Aadhaar, Marriage Cert', 20, 40, 5, 5, 20, '7-15 Working Days'],
    ['Death Certificate (Aaple Sarkar / CRS)', 'मृत्यु प्रमाण पत्र', 'मृत्यू दाखला नोंदणी / प्रत', 'Certificates', 'Health & Local Body', 'Maharashtra Government', 'Public Health Dept / Gram Panchayat / Municipal', VERIFIED_PORTALS.AAPLE_SARKAR, 'Hospital Death Memo / Crematorium Receipt, Deceased Aadhaar', 20, 40, 5, 5, 20, '7-15 Working Days'],
    ['Marriage Registration Certificate', 'विवाह पंजीकरण प्रमाण पत्र', 'विवाह नोंदणी प्रमाणपत्र', 'Certificates', 'Local Body', 'Maharashtra Government', 'Registrar of Marriages / Gram Panchayat', VERIFIED_PORTALS.AAPLE_SARKAR, 'Bride & Groom Aadhaar, Age Proof, Wedding Card, Joint Photo, 3 Witnesses', 50, 100, 15, 15, 50, '7-15 Working Days'],
    ['Gram Panchayat Property Tax Assessment Copy (Namuna 8)', 'ग्राम पंचायत नमूना 8 उतारा', 'ग्रामपंचायत नमुना ८ उतारा', 'Certificates', 'Rural Development', 'Maharashtra Government', 'Rural Development & Panchayat Raj Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Property Number, Aadhaar, Tax Receipt', 20, 35, 5, 5, 15, '7 Working Days'],
    ['Gram Panchayat No Dues Certificate', 'ग्राम पंचायत बकाया नहीं प्रमाण पत्र', 'ग्रामपंचायत थकबाकी नसल्याचा दाखला', 'Certificates', 'Rural Development', 'Maharashtra Government', 'Rural Development & Panchayat Raj Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Latest Tax Receipt, Aadhaar', 20, 35, 5, 5, 15, '7 Working Days'],
    ['Below Poverty Line (BPL) Certificate', 'बीपीएल (गरीबी रेखा से नीचे) प्रमाण पत्र', 'दारिद्र्यरेषेखालील (BPL) दाखला', 'Certificates', 'Rural Development', 'Maharashtra Government', 'Rural Development & Panchayat Raj Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'BPL Survey Number, Ration Card, Aadhaar', 20, 35, 5, 5, 15, '7 Working Days'],
    ['Municipal Trade License New / Renewal', 'नगर पालिका व्यापार लाइसेंस', 'नगरपरिषद व्यवसाय परवाना', 'Business', 'Urban Development', 'Maharashtra Government', 'Urban Development Department, Maharashtra', VERIFIED_PORTALS.MAHA_MUNCIPAL, 'Shop Rent Agreement / Tax Receipt, Aadhaar, PAN, Photo', 100, 120, 15, 15, 50, '15 Working Days'],
    ['Municipal Property Tax Online Payment', 'नगर पालिका संपत्ति कर भुगतान', 'नगरपरिषद मालमत्ता कर भरणा', 'Financial', 'Urban Development', 'Maharashtra Government', 'Urban Development Department, Maharashtra', VERIFIED_PORTALS.MAHA_MUNCIPAL, 'Property ID / Ward Number', 0, 30, 5, 0, 15, 'Instant'],
    ['New Ration Card Application (RCMS)', 'नया राशन कार्ड आवेदन', 'नवीन रेशन कार्ड अर्ज', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies & Consumer Protection Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Family Aadhaar Cards, Income Certificate, Gas Connection, Address Proof', 25, 75, 10, 10, 30, '15-30 Working Days'],
    ['Ration Card Member Addition', 'राशन कार्ड में नाम जोड़ना', 'रेशन कार्डमध्ये नाव समाविष्ट करणे', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies & Consumer Protection Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Existing Ration Card, New Member Aadhaar, Birth/Marriage Cert', 25, 55, 10, 10, 20, '15 Working Days'],
    ['Ration Card Member Deletion / Transfer', 'राशन कार्ड से नाम हटाना', 'रेशन कार्डमधून नाव कमी करणे', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies & Consumer Protection Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Existing Ration Card, Aadhaar, Death/Marriage Certificate', 25, 55, 10, 10, 20, '15 Working Days'],
    ['Ration Card Address / Category Change', 'राशन कार्ड पता / श्रेणी परिवर्तन', 'रेशन कार्ड पत्ता / प्रवर्ग बदल', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies & Consumer Protection Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Existing Ration Card, New Address Proof, Income Cert', 25, 55, 10, 10, 20, '15 Working Days'],
    ['Duplicate Ration Card Application', 'डुप्लीकेट राशन कार्ड आवेदन', 'दुय्यम रेशन कार्ड अर्ज', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies & Consumer Protection Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Ration Card Number, Head Aadhaar, Affidavit', 25, 55, 10, 10, 20, '15 Working Days'],
    ['MahaDBT Post-Matric Scholarship (SC/ST/OBC/VJNT/SBC)', 'महाडीबीटी पोस्ट-मैट्रिक छात्रवृत्ति', 'महाडीबीटी पोस्ट-मॅट्रिक शिष्यवृत्ती', 'Education', 'MahaDBT', 'Maharashtra Government', 'Social Justice / Tribal / OBC Welfare Dept', VERIFIED_PORTALS.MAHADB_T, 'Aadhaar (NPCI Linked), Caste & Validity, Income Cert, Marksheets, CAP Allotment', 0, 80, 15, 15, 40, '30-60 Working Days'],
    ['MahaDBT Rajarshi Chhatrapati Shahu Maharaj Tuition Fee Scheme', 'राजर्षि शाहू महाराज शिक्षण शुल्क योजना', 'राजर्षी शाहू महाराज शिक्षण शुल्क प्रतिपूर्ती', 'Education', 'MahaDBT', 'Maharashtra Government', 'Directorate of Technical / Higher Education', VERIFIED_PORTALS.MAHADB_T, 'Aadhaar, Domicile, Income Cert (<8 Lakh), CAP Letter, Marksheets', 0, 80, 15, 15, 40, '30-60 Working Days'],
    ['MahaDBT Dr. Panjabrao Deshmukh Hostel Maintenance Allowance', 'डॉ. पंजाबराव देशमुख निर्वाह भत्ता योजना', 'डॉ. पंजाबराव देशमुख वसतिगृह निर्वाह भत्ता', 'Education', 'MahaDBT', 'Maharashtra Government', 'Directorate of Technical / Higher Education', VERIFIED_PORTALS.MAHADB_T, 'Alpabhudharak / Registered Labour Cert, Hostel Rent Receipt, Aadhaar', 0, 80, 15, 15, 40, '30-60 Working Days'],
    ['MahaDBT Minority Scholarship (Technical & Higher)', 'अल्पसंख्यक छात्रवृत्ति (महाडीबीटी)', 'अल्पसंख्याक शिष्यवृत्ती योजना', 'Education', 'MahaDBT', 'Maharashtra Government', 'Minority Development Department, Maharashtra', VERIFIED_PORTALS.MAHADB_T, 'Minority Declaration, Income Cert, Domicile, Marksheets, Aadhaar', 0, 80, 15, 15, 40, '30-60 Working Days'],
    ['MahaDBT Scholarship Renewal Application', 'महाडीबीटी छात्रवृत्ति नवीनीकरण', 'महाडीबीटी शिष्यवृत्ती नूतनीकरण अर्ज', 'Education', 'MahaDBT', 'Maharashtra Government', 'MahaDBT Portal, Maharashtra', VERIFIED_PORTALS.MAHADB_T, 'Previous Year Marksheet, Current Fee Receipt, Income Certificate', 0, 60, 10, 10, 30, '30 Working Days'],
    ['Learner Driving Licence (LL) Application', 'लर्निंग ड्राइविंग लाइसेंस आवेदन', 'शिकाऊ वाहन चालक परवाना (LL)', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Motor Vehicles Department, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Aadhaar (Mobile Linked), Age & Address Proof, Photo, Signature', 201, 80, 10, 10, 40, 'Instant / 7 Days'],
    ['Permanent Driving Licence (DL) Application', 'स्थायी ड्राइविंग लाइसेंस आवेदन', 'पक्का वाहन चालक परवाना (DL)', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Motor Vehicles Department, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Valid Learner Licence (30+ Days old), Aadhaar, Form 1A (if 40+)', 716, 100, 10, 10, 40, '15-30 Working Days'],
    ['Driving Licence Renewal / Address Change', 'ड्राइविंग लाइसेंस नवीनीकरण / पता परिवर्तन', 'वाहन परवाना नूतनीकरण / पत्ता बदल', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Motor Vehicles Department, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Original DL, Aadhaar, Form 1A Medical Certificate (if applicable)', 416, 90, 10, 10, 40, '15 Working Days'],
    ['Vehicle Ownership Transfer (Form 29/30)', 'वाहन स्वामित्व हस्तांतरण', 'वाहन मालकी हस्तांतरण', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Motor Vehicles Department, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Original RC, Insurance, PUC, Buyer & Seller Aadhaar, Form 29 & 30', 300, 120, 15, 15, 50, '15-30 Working Days'],
    ['HSRP High Security Number Plate Booking', 'एचएसआरपी नंबर प्लेट बुकिंग', 'HSRP नंबर प्लेट नोंदणी', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Transport Commissioner Office, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Vehicle RC Copy, Chassis & Engine Number, Mobile OTP', 450, 70, 10, 0, 20, '7-15 Working Days'],
    ['Duplicate RC / Hypothecation Termination', 'डुप्लीकेट आरसी / लोन कटौती', 'दुय्यम आरसी / बोजा कमी करणे', 'Documents', 'RTO / Transport', 'Maharashtra Government', 'Motor Vehicles Department, Maharashtra', VERIFIED_PORTALS.PARIVAHAN, 'Bank NOC (Form 35), RC, Insurance, PUC, Aadhaar', 300, 100, 15, 15, 40, '15 Working Days'],
    ['Police Clearance Certificate (PCC / Character)', 'पुलिस चरित्र प्रमाण पत्र', 'पोलीस चारित्र्य पडताळणी दाखला', 'Certificates', 'Home / Police', 'Maharashtra Government', 'Maharashtra Police Department', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, School LC / Birth Cert, Photo, Company/Authority Request Letter', 100, 80, 10, 10, 30, '15-21 Working Days'],
    ['Maharashtra Shop & Establishment (Gumasta) Registration', 'गुमास्ता लाइसेंस पंजीकरण', 'शॉप ॲक्ट (गुमास्ता) नोंदणी', 'Business', 'Labour', 'Maharashtra Government', 'Industries, Energy & Labour Dept', VERIFIED_PORTALS.MAHA_LABOUR, 'Owner Aadhaar, PAN, Photo, Shop Photo with Marathi Board, Rent Agreement', 0, 120, 15, 15, 50, '1-3 Working Days'],
    ['BOCW Construction Worker Registration (Bandhkam Kamgar)', 'निर्माण श्रमिक पंजीकरण (बांधकाम कामगार)', 'इमारत व इतर बांधकाम कामगार नोंदणी', 'Certificates', 'Labour', 'Maharashtra Government', 'Maharashtra Building & Other Construction Workers Board', VERIFIED_PORTALS.MAHA_LABOUR, 'Aadhaar, Bank Passbook, Ration Card, 90-Day Work Certificate, Photo', 1, 80, 15, 15, 40, '15-30 Working Days'],
    ['BOCW Construction Worker Renewal & Welfare Claim', 'बांधकाम कामगार नवीनीकरण एवं योजना लाभ', 'बांधकाम कामगार नूतनीकरण व लाभ अर्ज', 'Certificates', 'Labour', 'Maharashtra Government', 'Maharashtra Building & Other Construction Workers Board', VERIFIED_PORTALS.MAHA_LABOUR, 'Registration Card, 90-Day Work Proof, Aadhaar, Bank Passbook', 1, 70, 10, 10, 30, '15-30 Working Days'],
    ['Mahaswayam Employment Exchange Registration', 'महास्वयं रोजगार पंजीकरण', 'महास्वयं रोजगार नोंदणी कार्ड', 'Recruitment', 'Employment', 'Maharashtra Government', 'Skill Development, Employment & Entrepreneurship Dept', VERIFIED_PORTALS.MAHA_ROJGAR, 'Aadhaar, SSC/HSC/Degree Marksheets, Caste Certificate, Photo', 0, 50, 10, 10, 20, 'Instant'],
    ['Ladka Bhau Yojana (Mukhyamantri Yuva Karya Prashikshan)', 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना', 'मुख्यमंत्री युवा कार्य प्रशिक्षण योजना', 'Recruitment', 'Employment', 'Maharashtra Government', 'Skill Development & Entrepreneurship Dept', VERIFIED_PORTALS.MAHA_ROJGAR, 'Aadhaar, Domicile, Education Marksheet, Bank Passbook (NPCI)', 0, 60, 10, 10, 30, '7-15 Working Days'],
    ['Mukhyamantri Majhi Ladki Bahin Yojana KYC / Status', 'मुख्यमंत्री माझी लाडकी बहीण योजना', 'मुख्यमंत्री माझी लाडकी बहीण योजना', 'Certificates', 'Women & Child', 'Maharashtra Government', 'Women & Child Development Dept, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar (Mobile Linked), Bank Passbook (DBT Active), Ration Card / Domicile', 0, 60, 10, 10, 30, '15 Working Days'],
    ['Lek Ladki Yojana Application', 'लेक लाडकी योजना आवेदन', 'लेक लाडकी योजना अर्ज', 'Certificates', 'Women & Child', 'Maharashtra Government', 'Women & Child Development Dept, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Yellow/Orange Ration Card, Girl Birth Cert, Parents Aadhaar, Bank Passbook', 0, 60, 10, 10, 30, '15-30 Working Days'],
    ['Sanjay Gandhi Niradhar Anudan Yojana', 'संजय गांधी निराधार अनुदान योजना', 'संजय गांधी निराधार अनुदान योजना', 'Certificates', 'Social Justice', 'Maharashtra Government', 'Social Justice & Special Assistance Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Age/Widow/Disability Proof, Income Cert (<21,000), Bank Passbook', 0, 70, 10, 10, 30, '30 Working Days'],
    ['Shravanbal Seva State Pension Scheme', 'श्रवणबाल सेवा राज्य निवृत्तीवेतन योजना', 'श्रवणबाळ सेवा राज्य निवृत्तीवेतन योजना', 'Certificates', 'Social Justice', 'Maharashtra Government', 'Social Justice & Special Assistance Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Age Proof (65+), Income Cert, Bank Passbook', 0, 70, 10, 10, 30, '30 Working Days'],
    ['UDID Divyang (Disability) Certificate & Card', 'दिव्यांग प्रमाण पत्र एवं यूडीआईडी कार्ड', 'दिव्यांग प्रमाणपत्र व UDID कार्ड', 'Certificates', 'Health & Social Justice', 'Maharashtra Government', 'Public Health / Social Justice Dept', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Photo, Medical Reports, Address Proof', 0, 70, 10, 10, 30, '15-30 Working Days'],
    ['MahaDBT Farmer Agricultural Mechanization / Drip Scheme', 'महाडीबीटी किसान कृषि यांत्रिकीकरण / सिंचाई योजना', 'महाडीबीटी शेतकरी कृषी यांत्रिकीकरण व ठिबक सिंचन', 'Agriculture', 'Agriculture Dept', 'Maharashtra Government', 'Department of Agriculture, Maharashtra', VERIFIED_PORTALS.MAHADB_T, 'Farmer ID / 7/12, 8A, Aadhaar, Bank Passbook, Caste Cert (if SC/ST)', 24, 70, 10, 10, 30, '30-60 Working Days'],
    ['Namo Shetkari Mahasanman Nidhi Status & e-KYC', 'नमो शेतकरी महासन्मान निधी ई-केवाईसी', 'नमो शेतकरी महासन्मान निधी स्टेटस व केवायसी', 'Agriculture', 'Agriculture Dept', 'Maharashtra Government', 'Department of Agriculture, Maharashtra', VERIFIED_PORTALS.PMKISAN, 'PM-KISAN Reg No, Aadhaar, Mobile OTP', 0, 35, 5, 0, 15, 'Instant'],
    ['Mahavitaran (MSEDCL) New Electricity Connection', 'महावितरण नया बिजली कनेक्शन', 'महावितरण नवीन वीज जोडणी अर्ज', 'Financial', 'Energy', 'Maharashtra Government', 'Maharashtra State Electricity Distribution Co. Ltd.', VERIFIED_PORTALS.MAHA_ELEC, 'Aadhaar, 7/12 or Property Tax Receipt, Wiring Test Report', 0, 90, 15, 10, 35, '7-15 Working Days'],
    ['Mahavitaran Electricity Bill Payment & Name Change', 'महावितरण बिजली बिल भुगतान / नाम परिवर्तन', 'महावितरण वीज बिल भरणा व नाव बदल', 'Financial', 'Energy', 'Maharashtra Government', 'Maharashtra State Electricity Distribution Co. Ltd.', VERIFIED_PORTALS.MAHA_ELEC, 'Consumer Number, Billing Unit, Sale Deed / Death Cert (for Name Change)', 0, 40, 5, 5, 20, 'Instant / 15 Days'],
    ['MPSC OTR Profile & Exam Application', 'एमपीएससी ओटीआर प्रोफाइल और परीक्षा आवेदन', 'MPSC वन टाइम रजिस्ट्रेशन व परीक्षा अर्ज', 'Recruitment', 'MPSC', 'Maharashtra Government', 'Maharashtra Public Service Commission', VERIFIED_PORTALS.MPSC, 'Aadhaar, SSC/Degree Marksheets, Caste/NCL/EWS Cert, Photo & Sign', 394, 100, 15, 15, 50, 'Instant'],
    ['Maharashtra Police Bharti / Talathi / ZP Exam Form', 'महाराष्ट्र पुलिस / तलाठी / जिला परिषद भर्ती फॉर्म', 'महाराष्ट्र पोलीस / तलाठी / जिल्हा परिषद भरती अर्ज', 'Recruitment', 'State Recruitment', 'Maharashtra Government', 'Maharashtra State Recruitment Boards', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Marksheets, Domicile, Caste/NCL/EWS, Photo & Sign', 450, 100, 15, 15, 50, 'Instant'],
    ['Maharashtra CET Cell (MHT-CET / MBA / MCA / B.Ed) Form', 'महाराष्ट्र सीईटी सेल प्रवेश परीक्षा फॉर्म', 'महाराष्ट्र CET सेल प्रवेश परीक्षा अर्ज', 'Education', 'CET Cell', 'Maharashtra Government', 'State Common Entrance Test Cell, Maharashtra', VERIFIED_PORTALS.MAHADB_T, 'Aadhaar, SSC/HSC Marksheets, Caste/Validity/NCL, Photo & Sign', 800, 100, 15, 15, 50, 'Instant'],
    ['Maharashtra Stamp Duty & e-Challan (GRAS)', 'महाराष्ट्र स्टाम्प ड्यूटी और ई-चालान (GRAS)', 'महाराष्ट्र मुद्रांक शुल्क व ई-चलन (GRAS)', 'Financial', 'Treasury', 'Maharashtra Government', 'Department of Registration & Stamps, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Party Names, PAN, Property Details, Amount', 0, 50, 10, 0, 20, 'Instant'],
    ['e-SBTR / Online Rent Agreement Registration', 'ऑनलाइन रेंट एग्रीमेंट पंजीकरण', 'ऑनलाईन भाडे करार नोंदणी (Leave & License)', 'Documents', 'Registration', 'Maharashtra Government', 'Department of Registration & Stamps, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Owner, Tenant & 2 Witnesses Aadhaar & PAN, Property Index II', 500, 200, 20, 10, 70, '1-2 Working Days'],
    ['Mahabhulekh Digital Crop Survey (e-Pik Pahani) Assistance', 'ई-पीक पाहणी सहायता', 'ई-पीक पाहणी नोंदणी सहाय्य', 'Agriculture', 'Revenue', 'Maharashtra Government', 'Department of Land Records, Maharashtra', VERIFIED_PORTALS.MAHABHULEKH, '7/12 Extract, Aadhaar, Mobile Number', 0, 35, 5, 0, 15, 'Instant'],
    ['Maharashtra State Board SSC/HSC Duplicate Marksheet', 'महाराष्ट्र बोर्ड डुप्लीकेट मार्कशीट', 'महाराष्ट्र बोर्ड दुय्यम गुणपत्रिका अर्ज', 'Education', 'MSBSHSE', 'Maharashtra Government', 'Maharashtra State Board of Secondary & Higher Secondary Education', VERIFIED_PORTALS.AAPLE_SARKAR, 'Seat Number, Passing Year, Aadhaar, Affidavit', 100, 70, 10, 10, 30, '15 Working Days'],
    ['Maharashtra Forest Dept / Vanvibhag Permit & Recruitment', 'वन विभाग भर्ती एवं सेवा आवेदन', 'वन विभाग सेवा व भरती अर्ज', 'Recruitment', 'Forest Dept', 'Maharashtra Government', 'Maharashtra Forest Department', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Education Proof, Domicile, Caste Certificate', 0, 80, 10, 10, 30, 'Instant'],
    ['Maharashtra Cooperative Housing Society Registration', 'सहकारी गृहनिर्माण संस्था पंजीकरण', 'सहकारी गृहनिर्माण संस्था नोंदणी', 'Business', 'Cooperation', 'Maharashtra Government', 'Commissioner for Cooperation & Registrar, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Members List, Building Plan, Completion Cert, Aadhaar', 500, 150, 20, 20, 60, '30 Working Days'],
    ['Maharashtra Weights & Measures License Renewal', 'माप-तौल लाइसेंस नवीनीकरण', 'वैधमापन शास्त्र परवाना नूतनीकरण', 'Business', 'Consumer Affairs', 'Maharashtra Government', 'Legal Metrology Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Old License, Stamping Certificate, Aadhaar, Shop Act', 200, 100, 15, 15, 40, '15 Working Days'],
    ['Maharashtra Pollution Control Board (MPCB) Consent', 'महाराष्ट्र प्रदूषण नियंत्रण बोर्ड सहमति', 'महाराष्ट्र प्रदूषण नियंत्रण मंडळ संमती अर्ज', 'Business', 'Environment', 'Maharashtra Government', 'Maharashtra Pollution Control Board', VERIFIED_PORTALS.AAPLE_SARKAR, 'Udyam Cert, Project Report, Land Proof, PAN, Aadhaar', 500, 150, 20, 20, 60, '30 Working Days'],
    ['Maharashtra FDA Drug / Cosmetic License Assistance', 'महाराष्ट्र एफडीए औषधि लाइसेंस सहायता', 'महाराष्ट्र अन्न व औषध प्रशासन परवाना सहाय्य', 'Business', 'FDA', 'Maharashtra Government', 'Food and Drug Administration, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Pharmacist Reg, Shop Layout, Rent Agreement, PAN, Aadhaar', 1500, 200, 25, 25, 50, '30 Working Days'],
    ['Maharashtra Irrigation Water Permission', 'सिंचाई जल अनुमति आवेदन', 'सिंचन पाणी परवानगी अर्ज', 'Agriculture', 'Water Resources', 'Maharashtra Government', 'Water Resources Department, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, '7/12, 8A, Canal/River Map, Aadhaar', 100, 80, 10, 10, 30, '21 Working Days'],
    ['Maharashtra Animal Husbandry Subsidy Scheme', 'पशुपालन सब्सिडी योजना आवेदन', 'पशुसंवर्धन अनुदान योजना अर्ज', 'Agriculture', 'Animal Husbandry', 'Maharashtra Government', 'Department of Animal Husbandry, Maharashtra', VERIFIED_PORTALS.MAHADB_T, '7/12, Aadhaar, Bank Passbook, Caste Certificate', 0, 70, 10, 10, 30, '30 Working Days'],
    ['Maharashtra Mukhyamantri Saur Krushi Vahini / Kusum', 'कुसुम सोलर पंप योजना आवेदन', 'महाऊर्जा कुसुम सोलर पंप योजना अर्ज', 'Agriculture', 'Energy', 'Maharashtra Government', 'Maharashtra Energy Development Agency (MEDA)', VERIFIED_PORTALS.MAHA_ELEC, '7/12 with Well/Borewell entry, Aadhaar, Bank Passbook', 0, 90, 15, 10, 35, '30-60 Working Days'],
    ['Maharashtra Antyodaya Anna Yojana / PHH Verification', 'अंत्योदय अन्न योजना सत्यापन', 'अंत्योदय अन्न योजना पडताळणी', 'Documents', 'Food & Civil Supplies', 'Maharashtra Government', 'Food, Civil Supplies Dept, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Ration Card, Income Certificate, Aadhaar', 0, 45, 5, 5, 15, '15 Working Days'],
    ['Nagpur District Collectorate Revenue Appeal / Case Status', 'नागपुर जिलाधिकारी राजस्व प्रकरण स्थिति', 'नागपूर जिल्हाधिकारी महसूल प्रकरण स्थिती', 'Land Records', 'Revenue', 'Maharashtra Government', 'District Collector Office, Nagpur', VERIFIED_PORTALS.AAPLE_SARKAR, 'Case Number, Year, Party Name', 0, 30, 5, 0, 15, 'Instant'],
    ['Maharashtra State Legal Services Authority Free Legal Aid', 'निःशुल्क विधिक सहायता आवेदन', 'मोफत कायदेशीर मदत अर्ज (MSLSA)', 'Certificates', 'Law & Judiciary', 'Maharashtra Government', 'Maharashtra State Legal Services Authority', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Income Proof, Case Summary', 0, 40, 10, 5, 15, '7-15 Working Days'],
    ['Maharashtra Gazetted Name Change (Rajpatra)', 'महाराष्ट्र राजपत्र नाम परिवर्तन (गैजेट)', 'महाराष्ट्र शासन राजपत्र नाव बदल (Gazette)', 'Documents', 'Printing & Stationery', 'Maharashtra Government', 'Directorate of Government Printing, Stationery & Publications', VERIFIED_PORTALS.AAPLE_SARKAR, 'Aadhaar, Birth/LC, Affidavit, Photo, Old Name Proof', 530, 120, 15, 15, 50, '15-30 Working Days'],
    ['Maharashtra Tourism Homestay Registration', 'महाराष्ट्र पर्यटन होमस्टे पंजीकरण', 'महाराष्ट्र पर्यटन होमस्टे नोंदणी', 'Business', 'Tourism', 'Maharashtra Government', 'Directorate of Tourism, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Property Ownership Proof, Aadhaar, PAN, Room Photos', 500, 120, 15, 15, 50, '21 Working Days'],
    ['Maharashtra Waqf Board / Charity Commissioner Trust Search', 'चैरिटी कमिश्नर ट्रस्ट खोज और प्रति', 'धर्मादाय आयुक्त ट्रस्ट शोध व प्रत', 'Certificates', 'Law & Judiciary', 'Maharashtra Government', 'Office of the Charity Commissioner, Maharashtra', VERIFIED_PORTALS.AAPLE_SARKAR, 'Trust Registration Number, Aadhaar', 50, 60, 10, 5, 25, '7-15 Working Days'],
    ['Maharashtra Skill Development Short-Term Course Reg', 'कौशल विकास प्रशिक्षण पंजीकरण', 'कौशल्य विकास प्रशिक्षण नोंदणी', 'Education', 'Skill Development', 'Maharashtra Government', 'Maharashtra State Skill Development Society', VERIFIED_PORTALS.MAHA_ROJGAR, 'Aadhaar, Marksheet, Photo', 0, 40, 5, 5, 20, 'Instant'],
    ['Maharashtra Niradhar / Widow Pension Annual Life Cert', 'निराधार पेंशन वार्षिक जीवन प्रमाण पत्र', 'निराधार पेन्शन वार्षिक हयातीचा दाखला', 'Certificates', 'Social Justice', 'Maharashtra Government', 'Social Justice Dept / Tahsil Office', VERIFIED_PORTALS.AAPLE_SARKAR, 'Pension PPO / Sanction Number, Aadhaar', 0, 35, 5, 0, 15, 'Instant'],

    // --- CENTRAL GOVERNMENT / INDIA SERVICES (84 SERVICES) ---
    ['Aadhaar Address Update Online (myAadhaar)', 'आधार कार्ड पता अपडेट', 'आधार कार्ड पत्ता अद्ययावत करणे', 'Documents', 'UIDAI', 'Central Government', 'Unique Identification Authority of India (UIDAI)', VERIFIED_PORTALS.UIDAI, 'Aadhaar (Mobile Linked), Valid Address Proof (Ration/Voter/Bank/Bill)', 50, 50, 10, 10, 30, '7-15 Working Days'],
    ['Aadhaar Document Update (10-Year POI/POA)', 'आधार दस्तावेज अपडेट (POI/POA)', 'आधार कागदपत्रे अद्ययावत करणे (POI/POA)', 'Documents', 'UIDAI', 'Central Government', 'Unique Identification Authority of India (UIDAI)', VERIFIED_PORTALS.UIDAI, 'Aadhaar (Mobile Linked), Identity Proof & Address Proof', 50, 40, 10, 10, 20, '7-15 Working Days'],
    ['Order Aadhaar PVC Card Online', 'आधार पीवीसी कार्ड ऑर्डर', 'आधार PVC कार्ड ऑर्डर करणे', 'Documents', 'UIDAI', 'Central Government', 'Unique Identification Authority of India (UIDAI)', VERIFIED_PORTALS.UIDAI, 'Aadhaar Number, Registered Mobile OTP', 50, 30, 0, 0, 20, '7-15 Working Days'],
    ['e-Aadhaar Download & Masked Aadhaar Print', 'ई-आधार डाउनलोड और प्रिंट', 'ई-आधार डाउनलोड व कलर प्रिंट', 'Documents', 'UIDAI', 'Central Government', 'Unique Identification Authority of India (UIDAI)', VERIFIED_PORTALS.UIDAI, 'Aadhaar / Enrolment ID, Registered Mobile OTP', 0, 20, 10, 0, 10, 'Instant'],
    ['Aadhaar Bank Seeding (NPCI DBT) Status Check', 'आधार बैंक डीबीटी लिंकिंग स्थिति जांच', 'आधार बँक NPCI लिंक स्थिती तपासणी', 'Financial', 'UIDAI', 'Central Government', 'UIDAI / NPCI', VERIFIED_PORTALS.UIDAI, 'Aadhaar Number, Mobile OTP', 0, 20, 5, 0, 10, 'Instant'],
    ['New PAN Card Application (Form 49A - Individual)', 'नया पैन कार्ड आवेदन (फॉर्म 49A)', 'नवीन पॅन कार्ड अर्ज (Form 49A)', 'Documents', 'Income Tax / PAN', 'Central Government', 'Income Tax Department (NSDL / UTIITSL)', VERIFIED_PORTALS.NSDL_PAN, 'Aadhaar Card, 2 Passport Photos, Signature', 107, 100, 10, 10, 30, '7-15 Working Days'],
    ['PAN Card Correction / Reprint (CSF Form)', 'पैन कार्ड सुधार / रीप्रिंट आवेदन', 'पॅन कार्ड दुरुस्ती / पुनर्मुद्रण अर्ज', 'Documents', 'Income Tax / PAN', 'Central Government', 'Income Tax Department (NSDL / UTIITSL)', VERIFIED_PORTALS.NSDL_PAN, 'Existing PAN Copy, Aadhaar, Proof of Correction, 2 Photos', 107, 100, 10, 10, 30, '10-15 Working Days'],
    ['Minor PAN Card Application (Below 18 Years)', 'नाबालिग पैन कार्ड आवेदन', 'अल्पवयीन पॅन कार्ड अर्ज', 'Documents', 'Income Tax / PAN', 'Central Government', 'Income Tax Department (NSDL / UTIITSL)', VERIFIED_PORTALS.UTIITSL_PAN, 'Minor Aadhaar, Parent Aadhaar, Parent Photo & Signature', 107, 100, 10, 10, 30, '10-15 Working Days'],
    ['Firm / Trust / Company PAN Card (Form 49A)', 'फर्म / ट्रस्ट / कंपनी पैन कार्ड', 'फर्म / ट्रस्ट / कंपनी पॅन कार्ड अर्ज', 'Business', 'Income Tax / PAN', 'Central Government', 'Income Tax Department (NSDL / UTIITSL)', VERIFIED_PORTALS.NSDL_PAN, 'Registration Certificate / Partnership Deed, Authorized Signatory Aadhaar', 107, 150, 15, 15, 50, '10-15 Working Days'],
    ['e-PAN Download (NSDL / UTIITSL / Income Tax)', 'ई-पैन कार्ड डाउनलोड और लेमिनेशन', 'ई-पॅन कार्ड डाउनलोड व प्रिंट', 'Documents', 'Income Tax / PAN', 'Central Government', 'Income Tax Department', VERIFIED_PORTALS.NSDL_PAN, 'PAN Number, Aadhaar Number, Date of Birth', 8, 25, 10, 0, 10, 'Instant'],
    ['PAN-Aadhaar Linking Status & Challan Payment', 'पैन-आधार लिंकिंग स्थिति और चालान', 'पॅन-आधार लिंक स्थिती व चलन', 'Financial', 'Income Tax', 'Central Government', 'Income Tax Department, Govt of India', VERIFIED_PORTALS.INCOMETAX, 'PAN Number, Aadhaar Number, Mobile Number', 1000, 60, 10, 0, 20, '3-5 Working Days'],
    ['Fresh Indian Passport Application (Normal)', 'नया पासपोर्ट आवेदन (सामान्य)', 'नवीन पासपोर्ट अर्ज (सामान्य)', 'Documents', 'MEA / Passport', 'Central Government', 'Ministry of External Affairs, Govt of India', VERIFIED_PORTALS.PASSPORT, 'Aadhaar, PAN, Birth Cert / School LC (for ECNR)', 1500, 150, 15, 15, 50, '15-30 Working Days'],
    ['Fresh Indian Passport Application (Tatkaal)', 'नया पासपोर्ट आवेदन (तत्काल)', 'नवीन पासपोर्ट अर्ज (तत्काळ)', 'Documents', 'MEA / Passport', 'Central Government', 'Ministry of External Affairs, Govt of India', VERIFIED_PORTALS.PASSPORT, 'Aadhaar, PAN, Voter ID / Birth Cert, Annexure E', 3500, 200, 15, 15, 50, '3-7 Working Days'],
    ['Passport Re-issue / Renewal Application', 'पासपोर्ट नवीनीकरण (री-इश्यू)', 'पासपोर्ट नूतनीकरण अर्ज', 'Documents', 'MEA / Passport', 'Central Government', 'Ministry of External Affairs, Govt of India', VERIFIED_PORTALS.PASSPORT, 'Old Original Passport, Aadhaar, Address Proof (if changed)', 1500, 150, 15, 15, 50, '15-30 Working Days'],
    ['Passport Police Clearance Certificate (PCC)', 'पासपोर्ट पुलिस क्लीयरेंस सर्टिफिकेट', 'पासपोर्ट पोलीस क्लिअरन्स प्रमाणपत्र (PCC)', 'Certificates', 'MEA / Passport', 'Central Government', 'Ministry of External Affairs, Govt of India', VERIFIED_PORTALS.PASSPORT, 'Valid Passport, Aadhaar, Employment/Visa Proof', 500, 120, 10, 10, 40, '15-21 Working Days'],
    ['New Voter ID Registration (Form 6)', 'नया मतदाता पहचान पत्र पंजीकरण (फॉर्म 6)', 'नवीन मतदार नोंदणी अर्ज (Form 6)', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'Aadhaar, Age Proof (18+), Passport Photo, Family EPIC Number', 0, 50, 10, 10, 20, '15-30 Working Days'],
    ['Voter ID Shifting / Correction / Replacement (Form 8)', 'मतदाता पहचान पत्र सुधार / पता परिवर्तन (फॉर्म 8)', 'मतदार ओळखपत्र दुरुस्ती / पत्ता बदल (Form 8)', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'EPIC Number, Aadhaar, Address/DOB Proof, Photo', 0, 50, 10, 10, 20, '15-30 Working Days'],
    ['Voter ID Deletion / Objection (Form 7)', 'मतदाता सूची से नाम हटाना (फॉर्म 7)', 'मतदार यादीतून नाव वगळणे (Form 7)', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'Applicant EPIC, Target EPIC, Death/Shifting Proof', 0, 40, 5, 5, 15, '15-30 Working Days'],
    ['Voter Aadhaar Linking (Form 6B)', 'मतदाता कार्ड आधार लिंकिंग (फॉर्म 6B)', 'मतदार कार्ड आधार लिंक (Form 6B)', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'EPIC Number, Aadhaar Number, Mobile OTP', 0, 30, 5, 0, 15, '7 Working Days'],
    ['e-EPIC Digital Voter Card Download', 'ई-ईपिक डिजिटल वोटर कार्ड डाउनलोड', 'डिजिटल मतदार ओळखपत्र (e-EPIC) डाउनलोड', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'EPIC Number, Registered Mobile OTP', 0, 25, 10, 0, 10, 'Instant'],
    ['DigiLocker Account Creation & Document Fetch', 'डिजिलॉकर खाता निर्माण और दस्तावेज डाउनलोड', 'डिजिलॉकर खाते नोंदणी व कागदपत्रे डाउनलोड', 'Documents', 'Digital India', 'Central Government', 'Ministry of Electronics & IT (MeitY)', VERIFIED_PORTALS.DIGILOCKER, 'Aadhaar (Mobile Linked), Security PIN', 0, 40, 10, 0, 20, 'Instant'],
    ['ABC ID (Academic Bank of Credits) Creation', 'एबीसी आईडी (एकेडमिक बैंक ऑफ क्रेडिट्स)', 'ABC आयडी नोंदणी (Academic Bank of Credits)', 'Education', 'Digital India', 'Central Government', 'Ministry of Education / DigiLocker', VERIFIED_PORTALS.DIGILOCKER, 'Aadhaar (Mobile Linked), College/University Name, Admission Year', 0, 40, 10, 0, 20, 'Instant'],
    ['UMANG App Unified Government Services Access', 'उमंग पोर्टल एकीकृत सरकारी सेवाएं', 'UMANG पोर्टल शासकीय सेवा सहाय्य', 'Documents', 'Digital India', 'Central Government', 'Ministry of Electronics & IT (MeitY)', VERIFIED_PORTALS.UMANG, 'Mobile Number, Aadhaar / Service ID', 0, 35, 5, 0, 15, 'Instant'],
    ['PM-KISAN New Farmer Registration', 'पीएम-किसान नया किसान पंजीकरण', 'पीएम-किसान नवीन शेतकरी नोंदणी', 'Agriculture', 'PM-KISAN', 'Central Government', 'Ministry of Agriculture & Farmers Welfare', VERIFIED_PORTALS.PMKISAN, 'Aadhaar, 7/12 & 8A Land Extract, Bank Passbook, Mobile OTP', 0, 60, 10, 10, 30, '15-30 Working Days'],
    ['PM-KISAN e-KYC & Beneficiary Status', 'पीएम-किसान ई-केवाईसी और स्थिति जांच', 'पीएम-किसान e-KYC व हप्ता तपासणी', 'Agriculture', 'PM-KISAN', 'Central Government', 'Ministry of Agriculture & Farmers Welfare', VERIFIED_PORTALS.PMKISAN, 'Aadhaar Number, Mobile OTP', 0, 35, 5, 0, 15, 'Instant'],
    ['PM Fasal Bima Yojana (PMFBY) Crop Insurance', 'प्रधानमंत्री फसल बीमा योजना आवेदन', 'प्रधानमंत्री पीक विमा योजना अर्ज', 'Agriculture', 'PMFBY', 'Central Government', 'Ministry of Agriculture & Farmers Welfare', VERIFIED_PORTALS.PMFBY, '7/12, 8A, Sowing Certificate, Aadhaar, Bank Passbook', 1, 60, 10, 10, 30, 'Instant'],
    ['Ayushman Bharat PM-JAY Golden Card Creation', 'आयुष्मान भारत गोल्डन कार्ड निर्माण', 'आयुष्मान भारत गोल्डन कार्ड नोंदणी', 'Certificates', 'Health', 'Central Government', 'National Health Authority (NHA)', VERIFIED_PORTALS.AYUSHMAN, 'Aadhaar (Mobile Linked), Ration Card / PM-JAY Family ID', 0, 40, 10, 0, 20, 'Instant / 24 Hrs'],
    ['ABHA Health ID Card Creation', 'आभा हेल्थ आईडी कार्ड निर्माण', 'ABHA हेल्थ आयडी कार्ड नोंदणी', 'Certificates', 'Health', 'Central Government', 'National Health Authority (ABDM)', VERIFIED_PORTALS.ABHA, 'Aadhaar (Mobile Linked)', 0, 30, 10, 0, 15, 'Instant'],
    ['e-Shram Card Registration (Unorganized Workers)', 'ई-श्रम कार्ड पंजीकरण', 'ई-श्रम कार्ड नोंदणी', 'Certificates', 'Labour', 'Central Government', 'Ministry of Labour & Employment', VERIFIED_PORTALS.ESHRAM, 'Aadhaar (Mobile Linked), Bank Account Details, Nominee Details', 0, 40, 10, 0, 20, 'Instant'],
    ['e-Shram Card Profile Update & Download', 'ई-श्रम कार्ड अपडेट और डाउनलोड', 'ई-श्रम कार्ड अद्ययावत व डाउनलोड', 'Certificates', 'Labour', 'Central Government', 'Ministry of Labour & Employment', VERIFIED_PORTALS.ESHRAM, 'UAN / Aadhaar, Mobile OTP', 0, 30, 10, 0, 15, 'Instant'],
    ['EPFO UAN Activation & KYC Update', 'ईपीएफओ यूएएन एक्टिवेशन और केवाईसी', 'EPFO UAN सक्रिय करणे व KYC', 'Financial', 'EPFO', 'Central Government', 'Employees Provident Fund Organisation', VERIFIED_PORTALS.EPFO, 'UAN Number, Aadhaar, PAN, Bank Account IFSC', 0, 50, 5, 5, 25, 'Instant / 7 Days'],
    ['EPFO Online PF Withdrawal Claim (Form 31/19/10C)', 'ईपीएफओ ऑनलाइन पीएफ निकासी दावा', 'EPFO ऑनलाईन PF काढणे (Form 31/19/10C)', 'Financial', 'EPFO', 'Central Government', 'Employees Provident Fund Organisation', VERIFIED_PORTALS.EPFO, 'Active UAN, Aadhaar OTP, Bank Passbook / Cancelled Cheque', 0, 80, 10, 10, 40, '7-20 Working Days'],
    ['EPFO PF Transfer Claim (Form 13)', 'ईपीएफओ पीएफ ट्रांसफर आवेदन (फॉर्म 13)', 'EPFO जुना PF नवीन खात्यात ट्रान्सफर', 'Financial', 'EPFO', 'Central Government', 'Employees Provident Fund Organisation', VERIFIED_PORTALS.EPFO, 'UAN, Previous & Present Member ID, Aadhaar OTP', 0, 70, 10, 5, 35, '7-15 Working Days'],
    ['EPFO Member Passbook Balance & Statement Print', 'ईपीएफओ पासबुक बैलेंस जांच और प्रिंट', 'EPFO पासबुक शिल्लक तपासणी व प्रिंट', 'Financial', 'EPFO', 'Central Government', 'Employees Provident Fund Organisation', VERIFIED_PORTALS.EPFO, 'UAN Number, Password, Mobile OTP', 0, 25, 10, 0, 10, 'Instant'],
    ['ESIC Pehchan Card & Insured Person Portal', 'ईएसआईसी पहचान कार्ड और पोर्टल सेवा', 'ESIC ओळखपत्र व विमाधारक सेवा', 'Financial', 'ESIC', 'Central Government', 'Employees State Insurance Corporation', VERIFIED_PORTALS.ESIC, 'ESIC Insurance Number, Aadhaar, Family Details', 0, 45, 10, 5, 20, 'Instant'],
    ['National Pension System (NPS) Subscriber Registration', 'राष्ट्रीय पेंशन प्रणाली (NPS) पंजीकरण', 'राष्ट्रीय निवृत्तीवेतन प्रणाली (NPS) नोंदणी', 'Financial', 'PFRDA / NPS', 'Central Government', 'Pension Fund Regulatory and Development Authority', VERIFIED_PORTALS.NPS, 'Aadhaar, PAN, Bank Account, Photo, Signature', 500, 100, 10, 10, 40, 'Instant'],
    ['Atal Pension Yojana (APY) Subscriber Status & PRAN', 'अटल पेंशन योजना (APY) प्राण कार्ड', 'अटल पेन्शन योजना PRAN स्टेटस व कार्ड', 'Financial', 'PFRDA / NPS', 'Central Government', 'PFRDA / NSDL CRA', VERIFIED_PORTALS.NPS, 'PRAN Number / Bank Account & DOB', 0, 30, 10, 0, 15, 'Instant'],
    ['Jeevan Pramaan Digital Life Certificate (Pensioners)', 'जीवन प्रमाण डिजिटल जीवन प्रमाण पत्र', 'जीवन प्रमाण डिजिटल हयातीचा दाखला', 'Certificates', 'Pension', 'Central Government', 'Department of Pension & Pensioners Welfare', VERIFIED_PORTALS.JEEVANPRAMAAN, 'Aadhaar, PPO Number, Bank Account, Biometric / Face Auth', 0, 50, 10, 0, 25, 'Instant'],
    ['National Scholarship Portal (NSP) OTR & Fresh Application', 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) आवेदन', 'राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP) अर्ज', 'Education', 'NSP', 'Central Government', 'Ministry of Electronics & IT / Education', VERIFIED_PORTALS.NSP, 'Aadhaar, NSP OTR, Income Cert, Caste Cert, Marksheets, Bonafide', 0, 80, 15, 15, 40, '30-60 Working Days'],
    ['NSP Scholarship Renewal Application', 'एनएसपी छात्रवृत्ति नवीनीकरण', 'NSP शिष्यवृत्ती नूतनीकरण अर्ज', 'Education', 'NSP', 'Central Government', 'National Scholarship Portal', VERIFIED_PORTALS.NSP, 'NSP Application ID, Previous Marksheet, Bonafide', 0, 60, 10, 10, 30, '30 Working Days'],
    ['National Career Service (NCS) Job Seeker Registration', 'नेशनल करियर सर्विस (NCS) पंजीकरण', 'नॅशनल करिअर सर्व्हिस (NCS) नोंदणी', 'Recruitment', 'NCS', 'Central Government', 'Ministry of Labour & Employment', VERIFIED_PORTALS.NCS, 'Aadhaar / PAN, Education Qualification, Mobile & Email', 0, 40, 10, 5, 20, 'Instant'],
    ['SSC OTR & Exam Application (CGL/CHSL/MTS/GD)', 'एसएससी ओटीआर और परीक्षा आवेदन', 'SSC वन टाइम रजिस्ट्रेशन व परीक्षा अर्ज', 'Recruitment', 'SSC', 'Central Government', 'Staff Selection Commission (SSC)', VERIFIED_PORTALS.SSC, 'Aadhaar, Matriculation Certificate, Live Photo & Signature', 100, 80, 10, 10, 40, 'Instant'],
    ['UPSC OTR & Civil Services / NDA / CDS Exam Form', 'यूपीएससी ओटीआर और परीक्षा फॉर्म', 'UPSC परीक्षा अर्ज (IAS/NDA/CDS)', 'Recruitment', 'UPSC', 'Central Government', 'Union Public Service Commission (UPSC)', VERIFIED_PORTALS.UPSC, 'Photo ID (Aadhaar/PAN), Marksheets, Photo, Sign, Category Cert', 100, 100, 15, 15, 50, 'Instant'],
    ['Railway Recruitment Board (RRB) Exam Application', 'रेलवे भर्ती बोर्ड (RRB) परीक्षा आवेदन', 'रेल्वे भरती मंडळ (RRB) परीक्षा अर्ज', 'Recruitment', 'Railways', 'Central Government', 'Ministry of Railways (RRB)', VERIFIED_PORTALS.RRB, 'Aadhaar, SSC/ITI/Degree Marksheets, Caste/EWS, Photo & Sign', 500, 80, 10, 10, 40, 'Instant'],
    ['IBPS Banking Exam Application (PO/Clerk/SO/RRB)', 'आईबीपीएस बैंकिंग परीक्षा आवेदन', 'IBPS बँकिंग परीक्षा अर्ज', 'Recruitment', 'Banking', 'Central Government', 'Institute of Banking Personnel Selection', VERIFIED_PORTALS.IBPS, 'Graduation Marksheet, Photo, Sign, Left Thumb Impression, Handwritten Declaration', 850, 100, 15, 15, 50, 'Instant'],
    ['India Post GDS Online Engagement Application', 'भारतीय डाक जीडीएस भर्ती आवेदन', 'भारतीय डाक विभाग (GDS) भरती अर्ज', 'Recruitment', 'India Post', 'Central Government', 'Department of Posts, Ministry of Communications', VERIFIED_PORTALS.INDIAPOST, '10th Marksheet, Aadhaar, Caste Certificate, Photo & Sign', 100, 70, 10, 10, 30, 'Instant'],
    ['AgniVeer / Indian Army / Navy / Airforce Recruitment Form', 'अग्निवीर / रक्षा भर्ती आवेदन', 'अग्निवीर / सैन्य भरती अर्ज', 'Recruitment', 'Defence', 'Central Government', 'Ministry of Defence, Govt of India', VERIFIED_PORTALS.NCS, 'Aadhaar, 10th/12th Marksheet, Domicile, Caste, Photo & Sign', 250, 80, 10, 10, 40, 'Instant'],
    ['NTA NEET-UG Medical Entrance Exam Application', 'एनटीए नीट-यूजी परीक्षा आवेदन', 'NTA NEET-UG वैद्यकीय प्रवेश परीक्षा अर्ज', 'Education', 'NTA', 'Central Government', 'National Testing Agency (NTA)', VERIFIED_PORTALS.NTA, 'Aadhaar, 10th & 12th Details, Category/EWS Cert, Postcard & Passport Photo', 1700, 120, 15, 15, 50, 'Instant'],
    ['NTA JEE Main Engineering Entrance Application', 'एनटीए जेईई मेन परीक्षा आवेदन', 'NTA JEE Main अभियांत्रिकी प्रवेश अर्ज', 'Education', 'NTA', 'Central Government', 'National Testing Agency (NTA)', VERIFIED_PORTALS.NTA, 'Aadhaar, 10th Marksheet, Category/EWS Cert, Photo & Sign', 1000, 100, 15, 15, 50, 'Instant'],
    ['NTA CUET-UG / CUET-PG Entrance Application', 'एनटीए सीयूईटी प्रवेश परीक्षा आवेदन', 'NTA CUET प्रवेश परीक्षा अर्ज', 'Education', 'NTA', 'Central Government', 'National Testing Agency (NTA)', VERIFIED_PORTALS.NTA, 'Aadhaar, Marksheets, Category Cert, Photo & Sign', 1000, 100, 15, 15, 50, 'Instant'],
    ['NTA UGC-NET / CSIR-NET Exam Application', 'एनटीए यूजीसी-नेट परीक्षा आवेदन', 'NTA UGC-NET परीक्षा अर्ज', 'Education', 'NTA', 'Central Government', 'National Testing Agency (NTA)', VERIFIED_PORTALS.NTA, 'PG Marksheet, Aadhaar, Category Cert, Photo & Sign', 1150, 100, 15, 15, 50, 'Instant'],
    ['CBSE Duplicate Marksheet / Migration Certificate', 'सीबीएसई डुप्लीकेट मार्कशीट / माइग्रेशन', 'CBSE दुय्यम गुणपत्रिका / मायग्रेशन दाखला', 'Education', 'CBSE', 'Central Government', 'Central Board of Secondary Education', VERIFIED_PORTALS.CBSE, 'Roll Number, School Code, Passing Year, Aadhaar', 250, 70, 10, 10, 30, '7-15 Working Days'],
    ['CTET Central Teacher Eligibility Test Form', 'सीटीईटी शिक्षक पात्रता परीक्षा आवेदन', 'CTET केंद्रीय शिक्षक पात्रता परीक्षा अर्ज', 'Education', 'CBSE', 'Central Government', 'Central Board of Secondary Education', VERIFIED_PORTALS.CBSE, 'B.Ed / D.El.Ed Details, Aadhaar, Photo & Sign', 1000, 90, 10, 10, 40, 'Instant'],
    ['Income Tax Return (ITR-1 Sahaj) e-Filing Assistance', 'आयकर रिटर्न (ITR-1) ई-फाइलिंग सहायता', 'आयकर विवरणपत्र (ITR-1) ई-फाइलिंग', 'Financial', 'Income Tax', 'Central Government', 'Income Tax Department, Govt of India', VERIFIED_PORTALS.INCOMETAX, 'PAN, Aadhaar, Form 16, Bank Interest Statement', 0, 200, 15, 10, 75, '1-2 Working Days'],
    ['Income Tax Return (ITR-4 Sugam) e-Filing Assistance', 'आयकर रिटर्न (ITR-4) ई-फाइलिंग सहायता', 'आयकर विवरणपत्र (ITR-4) ई-फाइलिंग', 'Financial', 'Income Tax', 'Central Government', 'Income Tax Department, Govt of India', VERIFIED_PORTALS.INCOMETAX, 'PAN, Aadhaar, Bank Statements, Business Turnover Summary', 0, 250, 15, 10, 85, '1-2 Working Days'],
    ['New GST Registration Application (REG-01)', 'नया जीएसटी पंजीकरण आवेदन', 'नवीन GST नोंदणी अर्ज', 'Business', 'GST', 'Central Government', 'Goods and Services Tax Network (GSTN)', VERIFIED_PORTALS.GST, 'PAN, Aadhaar, Photo, Business Address Proof (Electricity Bill + NOC/Rent)', 0, 250, 20, 20, 60, '3-7 Working Days'],
    ['GST Nil Return Filing (GSTR-1 & GSTR-3B)', 'जीएसटी निल रिटर्न फाइलिंग', 'GST निल रिटर्न फाइलिंग', 'Financial', 'GST', 'Central Government', 'Goods and Services Tax Network (GSTN)', VERIFIED_PORTALS.GST, 'GSTIN Login Credentials, Registered Mobile OTP', 0, 120, 10, 0, 40, 'Instant'],
    ['GST Registration Amendment / Cancellation', 'जीएसटी पंजीकरण संशोधन / रद्दीकरण', 'GST नोंदणी दुरुस्ती / रद्द करणे', 'Business', 'GST', 'Central Government', 'Goods and Services Tax Network (GSTN)', VERIFIED_PORTALS.GST, 'GSTIN Login, Supporting Document for Change', 0, 150, 10, 10, 40, '7-15 Working Days'],
    ['Udyam MSME Registration & Certificate', 'उद्यम एमएसएमई पंजीकरण', 'उद्यम MSME नोंदणी प्रमाणपत्र', 'Business', 'MSME', 'Central Government', 'Ministry of Micro, Small & Medium Enterprises', VERIFIED_PORTALS.UDYAM, 'Aadhaar (Mobile Linked), PAN, Bank Account IFSC, Business Activity', 0, 100, 10, 0, 40, 'Instant'],
    ['Udyam MSME Certificate Update / Reprint', 'उद्यम एमएसएमई प्रमाणपत्र अपडेट', 'उद्यम MSME प्रमाणपत्र अद्ययावत करणे', 'Business', 'MSME', 'Central Government', 'Ministry of Micro, Small & Medium Enterprises', VERIFIED_PORTALS.UDYAM, 'Udyam Registration Number, Mobile/Email OTP', 0, 50, 10, 0, 20, 'Instant'],
    ['FSSAI Basic Food Registration (1 Year)', 'एफएसएसएआई बेसिक फूड पंजीकरण (1 वर्ष)', 'FSSAI अन्न परवाना नोंदणी (१ वर्ष)', 'Business', 'FSSAI', 'Central Government', 'Food Safety and Standards Authority of India', VERIFIED_PORTALS.FSSAI, 'Aadhaar, PAN, Passport Photo, Shop Address Proof', 100, 120, 10, 10, 40, '7-15 Working Days'],
    ['FSSAI Basic Food Registration (5 Years)', 'एफएसएसएआई बेसिक फूड पंजीकरण (5 वर्ष)', 'FSSAI अन्न परवाना नोंदणी (५ वर्ष)', 'Business', 'FSSAI', 'Central Government', 'Food Safety and Standards Authority of India', VERIFIED_PORTALS.FSSAI, 'Aadhaar, PAN, Passport Photo, Shop Address Proof', 500, 120, 10, 10, 40, '7-15 Working Days'],
    ['FSSAI State License New / Renewal Assistance', 'एफएसएसएआई स्टेट लाइसेंस आवेदन', 'FSSAI राज्य अन्न परवाना अर्ज', 'Business', 'FSSAI', 'Central Government', 'Food Safety and Standards Authority of India', VERIFIED_PORTALS.FSSAI, 'FSMS Plan, Layout, Equipment List, Shop Act, Aadhaar, PAN', 2000, 250, 20, 20, 60, '15-30 Working Days'],
    ['GeM (Government e-Marketplace) Seller Registration', 'जेम पोर्टल विक्रेता पंजीकरण', 'GeM पोर्टल विक्रेता नोंदणी', 'Business', 'Commerce', 'Central Government', 'Ministry of Commerce & Industry', VERIFIED_PORTALS.GEM, 'Aadhaar, PAN, Udyam / GST, Bank Account, ITR Details', 0, 200, 15, 15, 70, '1-3 Working Days'],
    ['PMAY Urban / Gramin Beneficiary Status & Application', 'प्रधानमंत्री आवास योजना आवेदन / स्थिति', 'प्रधानमंत्री आवास योजना अर्ज व स्थिती', 'Certificates', 'Housing', 'Central Government', 'Ministry of Housing & Urban Affairs / Rural Dev', VERIFIED_PORTALS.PMAY, 'Aadhaar, Income Proof, Land/Plot Document, Bank Passbook', 0, 60, 10, 10, 30, '30-60 Working Days'],
    ['PM Vishwakarma Yojana Artisan Registration', 'पीएम विश्वकर्मा योजना पंजीकरण', 'पीएम विश्वकर्मा योजना नोंदणी', 'Business', 'MSME', 'Central Government', 'Ministry of Micro, Small & Medium Enterprises', VERIFIED_PORTALS.PMVISHWAKARMA, 'Aadhaar (Mobile Linked), Ration Card, Bank Passbook, Artisan Trade', 0, 60, 10, 0, 30, '15-30 Working Days'],
    ['PM SVANidhi Street Vendor Micro-Credit Loan Application', 'पीएम स्वनिधी स्ट्रीट वेंडर ऋण आवेदन', 'पीएम स्वनिधी पथविक्रेता कर्ज अर्ज', 'Financial', 'Urban Affairs', 'Central Government', 'Ministry of Housing & Urban Affairs', VERIFIED_PORTALS.PMSVANIDHI, 'Aadhaar (Mobile Linked), Vending Certificate / LoR, Bank Passbook', 0, 60, 10, 10, 30, '15-30 Working Days'],
    ['PM Surya Ghar Muft Bijli Yojana Solar Rooftop Reg', 'पीएम सूर्य घर मुफ्त बिजली योजना पंजीकरण', 'पीएम सूर्य घर मोफत वीज योजना नोंदणी', 'Financial', 'New & Renewable Energy', 'Central Government', 'Ministry of New and Renewable Energy', VERIFIED_PORTALS.UMANG, 'Electricity Consumer Number, Mobile Number, Aadhaar, Bank Passbook', 0, 60, 10, 10, 30, '15-30 Working Days'],
    ['Sukanya Samriddhi Yojana (SSY) Form & Guide', 'सुकन्या समृद्धि योजना आवेदन फॉर्म', 'सुकन्या समृद्धी योजना अर्ज', 'Financial', 'Finance / Post', 'Central Government', 'Ministry of Finance / India Post', VERIFIED_PORTALS.INDIAPOST, 'Girl Birth Certificate (<10 Yrs), Parent Aadhaar & PAN, Photos', 0, 40, 10, 5, 15, 'Instant'],
    ['PM Jeevan Jyoti & Suraksha Bima Form Assistance', 'पीएम जीवन ज्योति और सुरक्षा बीमा फॉर्म', 'पीएम जीवन ज्योती व सुरक्षा विमा अर्ज', 'Financial', 'Finance', 'Central Government', 'Department of Financial Services', VERIFIED_PORTALS.UMANG, 'Bank Passbook, Aadhaar, Nominee Details', 456, 30, 5, 0, 15, 'Instant'],
    ['e-Courts Case Status & Judgment Copy Search', 'ई-कोर्ट केस स्थिति और आदेश प्रति', 'ई-कोर्ट न्यायालयीन प्रकरण स्थिती व निकाल', 'Certificates', 'Law & Justice', 'Central Government', 'Department of Justice, Govt of India', VERIFIED_PORTALS.UMANG, 'CNR Number / Case Type, Number & Year', 0, 30, 10, 0, 15, 'Instant'],
    ['Parivahan Challan Online Payment & Receipt', 'परिवहन ई-चालान ऑनलाइन भुगतान', 'वाहतूक ई-चलन ऑनलाईन भरणा', 'Financial', 'Road Transport', 'Central Government', 'Ministry of Road Transport & Highways', VERIFIED_PORTALS.PARIVAHAN, 'Vehicle Number / Challan Number, Mobile OTP', 0, 30, 5, 0, 15, 'Instant'],
    ['FASTag KYC Update & Recharge Assistance', 'फास्टैग केवाईसी अपडेट सहायता', 'FASTag केवायसी अद्ययावत सहाय्य', 'Financial', 'Road Transport', 'Central Government', 'NHAI / IHMCL', VERIFIED_PORTALS.PARIVAHAN, 'Vehicle RC, Owner Aadhaar, PAN, Photo', 0, 40, 5, 5, 20, 'Instant'],
    ['Central Govt RTI Online Application Filing', 'केंद्रीय आरटीआई ऑनलाइन आवेदन', 'केंद्र सरकार माहिती अधिकार (RTI) अर्ज', 'Certificates', 'DoPT', 'Central Government', 'Department of Personnel & Training', VERIFIED_PORTALS.UMANG, 'Aadhaar, RTI Query Draft, BPL Proof (if exempt)', 10, 50, 10, 0, 20, '30 Working Days'],
    ['CPGRAMS Central Public Grievance Registration', 'सीपीग्राम्स जन शिकायत पंजीकरण', 'CPGRAMS केंद्र शासन तक्रार नोंदणी', 'Certificates', 'DARPG', 'Central Government', 'Dept of Administrative Reforms & Public Grievances', VERIFIED_PORTALS.UMANG, 'Mobile/Email, Grievance Details & Supporting PDF', 0, 40, 5, 5, 20, '30 Working Days'],
    ['Startup India DPIIT Recognition Application', 'स्टार्टअप इंडिया डीपीआईआईटी मान्यता', 'स्टार्टअप इंडिया DPIIT नोंदणी अर्ज', 'Business', 'DPIIT', 'Central Government', 'Dept for Promotion of Industry and Internal Trade', VERIFIED_PORTALS.UMANG, 'Company/LLP Incorporation Cert, PAN, Pitch Deck, Director Details', 0, 250, 20, 20, 60, '7-15 Working Days'],
    ['IEC (Import Export Code) DGFT Registration', 'आयात निर्यात कोड (IEC) पंजीकरण', 'आयात निर्यात कोड (IEC) नोंदणी', 'Business', 'DGFT', 'Central Government', 'Directorate General of Foreign Trade', VERIFIED_PORTALS.UMANG, 'Firm PAN, Aadhaar, Cancelled Cheque, Address Proof', 500, 200, 15, 15, 50, '1-3 Working Days'],
    ['EPFO UAN Death Claim / EDLI Pension Form 20/5IF', 'ईपीएफओ मृत्यु दावा फॉर्म 20/5IF', 'EPFO मृत्यू दावा अर्ज (Form 20/5IF)', 'Financial', 'EPFO', 'Central Government', 'Employees Provident Fund Organisation', VERIFIED_PORTALS.EPFO, 'Death Certificate, Claimant Aadhaar, Bank Passbook, Succession/Family Cert', 0, 120, 15, 15, 50, '15-30 Working Days'],
    ['NSDL / CDSL Consolidated Account Statement (CAS) Print', 'एनएसडीएल डीमैट स्टेटमेंट प्रिंट', 'NSDL डीमॅट स्टेटमेंट प्रिंट', 'Financial', 'Finance', 'Central Government', 'NSDL / Ministry of Finance', VERIFIED_PORTALS.NSDL_PAN, 'PAN, DP ID, Client ID, DOB', 0, 30, 10, 0, 15, 'Instant'],
    ['Kisan Credit Card (KCC) Application Form Assistance', 'किसान क्रेडिट कार्ड (KCC) आवेदन', 'किसान क्रेडिट कार्ड (KCC) अर्ज सहाय्य', 'Agriculture', 'Agriculture', 'Central Government', 'Ministry of Agriculture & Farmers Welfare', VERIFIED_PORTALS.PMKISAN, '7/12, 8A, Aadhaar, PAN, Bank Passbook, Photos', 0, 60, 10, 10, 30, '15-30 Working Days'],
    ['National Voters Service Track Application Status', 'मतदाता आवेदन स्थिति जांच', 'मतदार अर्ज स्थिती तपासणी', 'Documents', 'Election Commission', 'Central Government', 'Election Commission of India (ECI)', VERIFIED_PORTALS.NVSP_VOTER, 'Reference ID, State', 0, 20, 5, 0, 10, 'Instant'],
    ['Passport Appointment Rescheduling & Status Track', 'पासपोर्ट अपॉइंटमेंट रीशेड्यूल और स्थिति', 'पासपोर्ट अपॉइंटमेंट बदल व स्थिती तपासणी', 'Documents', 'MEA / Passport', 'Central Government', 'Ministry of External Affairs', VERIFIED_PORTALS.PASSPORT, 'ARN File Number, Date of Birth, Portal Login', 0, 40, 5, 0, 20, 'Instant'],
    ['Aadhaar Lock / Unlock Biometrics Security Service', 'आधार बायोमेट्रिक लॉक/अनलॉक सेवा', 'आधार बायोमेट्रिक लॉक/अनलॉक सुरक्षा', 'Documents', 'UIDAI', 'Central Government', 'Unique Identification Authority of India (UIDAI)', VERIFIED_PORTALS.UIDAI, 'Aadhaar Number, Virtual ID (VID), Registered Mobile OTP', 0, 30, 5, 0, 15, 'Instant'],
    ['Income Tax AIS / TIS & Form 26AS Statement Download', 'आयकर एआईएस / 26AS स्टेटमेंट डाउनलोड', 'आयकर AIS / Form 26AS स्टेटमेंट डाउनलोड', 'Financial', 'Income Tax', 'Central Government', 'Income Tax Department, Govt of India', VERIFIED_PORTALS.INCOMETAX, 'PAN, Income Tax Portal Password, Mobile OTP', 0, 40, 10, 0, 20, 'Instant'],
    ['Central Govt Pensioners PPO & Track Status (Bhavishya)', 'केंद्रीय पेंशनर्स पीपीओ स्थिति (भविष्य)', 'केंद्र सरकारी पेन्शन स्थिती (Bhavishya)', 'Financial', 'Pension', 'Central Government', 'Department of Pension & Pensioners Welfare', VERIFIED_PORTALS.JEEVANPRAMAAN, 'PAN / PPO Number, Registered Mobile/Email', 0, 35, 5, 0, 15, 'Instant'],
    ['Swayam / NPTEL Central Online Course Exam Registration', 'स्वयं / एनपीटीईएल परीक्षा पंजीकरण', 'SWAYAM / NPTEL परीक्षा नोंदणी', 'Education', 'Education', 'Central Government', 'Ministry of Education, Govt of India', VERIFIED_PORTALS.NTA, 'Email ID, College Details, Aadhaar, Photo & Sign', 1000, 70, 10, 10, 30, 'Instant'],
    ['Central Sector Scheme of Scholarship (CSSS) College Form', 'केंद्रीय क्षेत्र छात्रवृत्ति योजना (CSSS)', 'केंद्रीय क्षेत्र शिष्यवृत्ती योजना (CSSS)', 'Education', 'NSP', 'Central Government', 'Department of Higher Education, Govt of India', VERIFIED_PORTALS.NSP, '12th Marksheet (Top 20 Percentile), Aadhaar, Income Cert, Bonafide', 0, 80, 15, 15, 40, '30-60 Working Days']
  ];

  return rawCatalog.slice(0, 169).map((item, idx) => {
    const [
      nameEn, nameHi, nameMr, category, subcategory, govtLevel,
      department, officialUrl, docs, govtFee, shopFee,
      printingCharge, scanningCharge, formFillingCharge, estTime
    ] = item;
    const total = govtFee + shopFee + printingCharge + scanningCharge + formFillingCharge;
    return {
      id: `SRV-${String(idx + 1).padStart(3, '0')}`,
      nameEn,
      nameHi,
      nameMr,
      category,
      subcategory,
      govtLevel,
      state: govtLevel === 'Maharashtra Government' ? 'Maharashtra' : 'All India',
      department,
      officialWebsite: officialUrl,
      directApplicationLink: officialUrl,
      requiredDocuments: docs,
      eligibility: govtLevel === 'Maharashtra Government'
        ? 'Resident of Maharashtra meeting respective department norms.'
        : 'Indian Citizen meeting scheme/authority eligibility criteria.',
      estimatedProcessingTime: estTime,
      govtFee,
      shopFee,
      printingCharge,
      scanningCharge,
      formFillingCharge,
      extraCharges: 0,
      discount: 0,
      totalPrice: total,
      instructions: 'Verify original documents before scanning at 200 DPI PDF/JPG. Confirm mobile OTP with customer.',
      isActive: true,
      verificationStatus: 'Verified Official Source',
      lastVerifiedDate: '2026-12-16',
      createdAt: '2026-01-01T09:00:00+05:30',
      updatedAt: '2026-12-16T09:00:00+05:30'
    };
  });
}

// ============================================================================
// 3. SAMPLE EMBEDDED PREVIEW GENERATOR FOR SEEDED DEMO DOCUMENTS
// ============================================================================
function createSampleDocPreviewDataUrl(title, subtext) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
    <rect width="600" height="380" fill="#f8fafc" rx="16"/>
    <rect x="20" y="20" width="560" height="340" fill="#ffffff" stroke="#0d9488" stroke-width="3" rx="12"/>
    <rect x="20" y="20" width="560" height="56" fill="#0f766e" rx="10"/>
    <text x="40" y="54" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="bold">ANUSAYA CYBER CAFE - VERIFIED DOCUMENT VAULT</text>
    <text x="40" y="120" fill="#0f172a" font-family="sans-serif" font-size="22" font-weight="bold">${title}</text>
    <text x="40" y="155" fill="#475569" font-family="sans-serif" font-size="15">${subtext}</text>
    <line x1="40" y1="185" x2="540" y2="185" stroke="#cbd5e1" stroke-width="2"/>
    <text x="40" y="225" fill="#059669" font-family="sans-serif" font-size="14" font-weight="bold">Status: Accessible to EMP-001, EMP-002 (Form Operator) &amp; Owner</text>
    <text x="40" y="255" fill="#64748b" font-family="sans-serif" font-size="13">Location: Belona, Nagpur | Retention Policy: 30-Day Auto-Cleanup</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const INITIAL_EMPLOYEES = [
  {
    id: 'EMP-003',
    name: 'Anusaya Owner (Super Admin)',
    role: 'OWNER',
    roleLabel: 'Owner / Super Admin',
    mobile: '9823000001',
    pin: '1111',
    counter: 'Counter 1 (Admin)',
    branch: 'Belona Main Branch',
    salary: 0,
    active: true,
    joinedDate: '2024-01-01'
  },
  {
    id: 'EMP-001',
    name: 'Ramesh Deshmukh',
    role: 'ENTRY_OPERATOR',
    roleLabel: 'Entry Operator',
    mobile: '9823000002',
    pin: '2222',
    counter: 'Counter 2 (Reception)',
    branch: 'Belona Main Branch',
    salary: 12000,
    active: true,
    joinedDate: '2025-03-15'
  },
  {
    id: 'EMP-002',
    name: 'Priya Wankhede',
    role: 'FORM_OPERATOR',
    roleLabel: 'Form Operator',
    mobile: '9823000003',
    pin: '3333',
    counter: 'Counter 3 (Processing)',
    branch: 'Belona Main Branch',
    salary: 14500,
    active: true,
    joinedDate: '2025-05-01'
  }
];

const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-2026-0001',
    fullName: 'Suresh Mahadeo Gawande',
    mobile: '9850123456',
    altMobile: '9422123456',
    address: 'Ward No. 4, Near Hanuman Mandir',
    village: 'Belona',
    taluka: 'Narkhed',
    district: 'Nagpur',
    state: 'Maharashtra',
    pinCode: '441305',
    dob: '1984-06-14',
    notes: 'Regular farmer client - PM-KISAN & 7/12 extracts',
    createdAt: '2026-12-10T10:15:00+05:30'
  },
  {
    id: 'CUST-2026-0002',
    fullName: 'Snehal Ashokrao Bhoyar',
    mobile: '9765432109',
    altMobile: '',
    address: 'Main Road, Belona',
    village: 'Belona',
    taluka: 'Narkhed',
    district: 'Nagpur',
    state: 'Maharashtra',
    pinCode: '441305',
    dob: '2004-09-22',
    notes: 'B.Sc Final Year Student - MahaDBT & Caste Validity',
    createdAt: '2026-12-14T11:30:00+05:30'
  },
  {
    id: 'CUST-2026-0003',
    fullName: 'Rajeshwar Vitthalrao Thakre',
    mobile: '9370987654',
    altMobile: '',
    address: 'At Post Sawargaon, Taluka Narkhed',
    village: 'Sawargaon',
    taluka: 'Narkhed',
    district: 'Nagpur',
    state: 'Maharashtra',
    pinCode: '441306',
    dob: '1979-11-05',
    notes: 'Kirana store owner - Udyam & FSSAI license',
    createdAt: '2026-12-16T09:45:00+05:30'
  }
];

const INITIAL_APPLICATIONS = [
  {
    id: 'APP-2026-000001',
    trackingId: 'ANU-2026-000001',
    customerId: 'CUST-2026-0001',
    customerName: 'Suresh Mahadeo Gawande',
    customerMobile: '9850123456',
    serviceId: 'SRV-001',
    serviceName: 'Caste Certificate (SC/ST/OBC/VJNT)',
    employeeId: 'EMP-002',
    registrationDate: '2026-12-14',
    status: 'SUBMITTED_GOVT',
    govtRefNumber: 'MH-2026-99482710',
    expectedCompletionDate: '2026-12-29',
    deliveryStatus: 'PENDING_HANDOVER',
    missingDocuments: '',
    customerInstructions: 'Submitted on Aaple Sarkar portal. Tahsil verification underway.',
    priceSnapshot: {
      govtFee: 35,
      shopFee: 65,
      printingCharge: 10,
      scanningCharge: 10,
      formFillingCharge: 30,
      discount: 0,
      totalPrice: 150
    },
    paidAmount: 100,
    isAdvanceOnly: false,
    documents: [
      {
        id: 'DOC-1',
        name: 'Aadhaar_Suresh.jpg',
        type: 'image/svg+xml',
        size: '420 KB',
        verified: true,
        uploadedAt: '2026-12-14 10:20',
        uploadedTimestamp: Date.now() - 2 * 86400000,
        retentionDays: 30,
        dataUrl: createSampleDocPreviewDataUrl('Aadhaar_Suresh.jpg', 'Applicant: Suresh Mahadeo Gawande | Caste Certificate')
      },
      {
        id: 'DOC-2',
        name: 'School_LC_1999.jpg',
        type: 'image/svg+xml',
        size: '610 KB',
        verified: true,
        uploadedAt: '2026-12-14 10:22',
        uploadedTimestamp: Date.now() - 2 * 86400000,
        retentionDays: 30,
        dataUrl: createSampleDocPreviewDataUrl('School_LC_1999.jpg', 'School Leaving Certificate | Verified Lineage Proof')
      }
    ],
    timeline: [
      { step: 'Registered at Counter', time: '14 Dec 2026, 10:20 AM', done: true },
      { step: 'Documents Verified', time: '14 Dec 2026, 11:05 AM', done: true },
      { step: 'Submitted on Govt Portal', time: '14 Dec 2026, 01:15 PM', done: true },
      { step: 'Certificate Approved', time: 'Expected 29 Dec 2026', done: false },
      { step: 'Handed Over to Customer', time: 'Pending', done: false }
    ]
  },
  {
    id: 'APP-2026-000002',
    trackingId: 'ANU-2026-000002',
    customerId: 'CUST-2026-0002',
    customerName: 'Snehal Ashokrao Bhoyar',
    customerMobile: '9765432109',
    serviceId: 'SRV-036',
    serviceName: 'MahaDBT Post-Matric Scholarship (SC/ST/OBC/VJNT/SBC)',
    employeeId: 'EMP-002',
    registrationDate: '2026-12-16',
    status: 'DOCS_PENDING',
    govtRefNumber: '',
    expectedCompletionDate: '2027-01-20',
    deliveryStatus: 'IN_PROGRESS',
    missingDocuments: 'Latest Income Certificate (2026-27) & College Bonafide',
    customerInstructions: 'Please bring original Tahsil Income Certificate to complete MahaDBT upload.',
    priceSnapshot: {
      govtFee: 0,
      shopFee: 80,
      printingCharge: 15,
      scanningCharge: 15,
      formFillingCharge: 40,
      discount: 0,
      totalPrice: 150
    },
    paidAmount: 150,
    isAdvanceOnly: true,
    documents: [
      {
        id: 'DOC-3',
        name: 'CAP_Allotment_Snehal.jpg',
        type: 'image/svg+xml',
        size: '310 KB',
        verified: true,
        uploadedAt: '2026-12-16 10:05',
        uploadedTimestamp: Date.now(),
        retentionDays: 30,
        dataUrl: createSampleDocPreviewDataUrl('CAP_Allotment_Snehal.jpg', 'Applicant: Snehal Bhoyar | MahaDBT Scholarship CAP Letter')
      }
    ],
    timeline: [
      { step: 'Registered at Counter', time: '16 Dec 2026, 10:05 AM', done: true },
      { step: 'Documents Verified', time: 'Awaiting Income Certificate', done: false },
      { step: 'Submitted on Govt Portal', time: 'Pending', done: false },
      { step: 'Certificate Approved', time: 'Pending', done: false },
      { step: 'Handed Over to Customer', time: 'Pending', done: false }
    ]
  },
  {
    id: 'APP-2026-000003',
    trackingId: 'ANU-2026-000003',
    customerId: 'CUST-2026-0003',
    customerName: 'Rajeshwar Vitthalrao Thakre',
    customerMobile: '9370987654',
    serviceId: 'SRV-091',
    serviceName: 'New PAN Card Application (Form 49A - Individual)',
    employeeId: 'EMP-001',
    registrationDate: '2026-12-16',
    status: 'COMPLETED',
    govtRefNumber: 'N-883920194827162',
    expectedCompletionDate: '2026-12-16',
    deliveryStatus: 'DELIVERED',
    missingDocuments: '',
    customerInstructions: 'e-PAN printed & laminated. Physical card will arrive via Speed Post in 12 days.',
    priceSnapshot: {
      govtFee: 107,
      shopFee: 100,
      printingCharge: 10,
      scanningCharge: 10,
      formFillingCharge: 30,
      discount: 7,
      totalPrice: 250
    },
    paidAmount: 250,
    isAdvanceOnly: false,
    documents: [],
    timeline: [
      { step: 'Registered at Counter', time: '16 Dec 2026, 09:50 AM', done: true },
      { step: 'Documents Verified', time: '16 Dec 2026, 09:55 AM', done: true },
      { step: 'Submitted on Govt Portal', time: '16 Dec 2026, 10:12 AM', done: true },
      { step: 'Certificate Approved', time: '16 Dec 2026, 12:30 PM', done: true },
      { step: 'Handed Over to Customer', time: '16 Dec 2026, 01:10 PM', done: true }
    ]
  }
];

const INITIAL_TRANSACTIONS = [
  {
    id: 'TXN-2026-0001',
    date: '2026-12-14',
    type: 'EARNED_REVENUE',
    category: 'Service + Govt Fee',
    applicationId: 'APP-2026-000001',
    customerId: 'CUST-2026-0001',
    customerName: 'Suresh Mahadeo Gawande',
    amount: 100,
    govtFeePart: 35,
    shopRevenuePart: 65,
    mode: 'CASH',
    recordedBy: 'EMP-001',
    note: 'Partial payment for Caste Certificate'
  },
  {
    id: 'TXN-2026-0002',
    date: '2026-12-16',
    type: 'ADVANCE_COLLECTION',
    category: 'Advance Deposit (Liability)',
    applicationId: 'APP-2026-000002',
    customerId: 'CUST-2026-0002',
    customerName: 'Snehal Ashokrao Bhoyar',
    amount: 150,
    govtFeePart: 0,
    shopRevenuePart: 0,
    mode: 'UPI',
    recordedBy: 'EMP-001',
    note: 'Advance received; awaiting income certificate before submission'
  },
  {
    id: 'TXN-2026-0003',
    date: '2026-12-16',
    type: 'EARNED_REVENUE',
    category: 'Service + Govt Fee',
    applicationId: 'APP-2026-000003',
    customerId: 'CUST-2026-0003',
    customerName: 'Rajeshwar Vitthalrao Thakre',
    amount: 250,
    govtFeePart: 107,
    shopRevenuePart: 143,
    mode: 'UPI',
    recordedBy: 'EMP-001',
    note: 'Full payment for New PAN Card'
  }
];

const INITIAL_EXPENSES = [
  {
    id: 'EXP-2026-001',
    date: '2026-12-15',
    category: 'Paper & Stationery',
    amount: 450,
    mode: 'CASH',
    description: 'JK Copier A4 75 GSM Ream x 2 + Lamination Pouches',
    enteredBy: 'EMP-001',
    status: 'APPROVED',
    approvedBy: 'EMP-003'
  },
  {
    id: 'EXP-2026-002',
    date: '2026-12-16',
    category: 'Ink & Toner',
    amount: 320,
    mode: 'UPI',
    description: 'Epson L3250 Black & Cyan Ink Bottle Refill',
    enteredBy: 'EMP-002',
    status: 'PENDING_APPROVAL',
    approvedBy: ''
  }
];

// ============================================================================
// 4. MAIN ERP APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('hi');
  const [darkMode, setDarkMode] = useState(false);
  const t = TRANSLATIONS[lang];

  const [currentUser, setCurrentUser] = useState(INITIAL_EMPLOYEES[0]);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmpId, setLoginEmpId] = useState('EMP-002');
  const [loginPin, setLoginPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const [previewDocModal, setPreviewDocModal] = useState(null);

  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem('anu_erp_services_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 169) return parsed;
      }
    } catch (e) { /* fallback */ }
    return buildInitial169Services();
  });

  const [priceHistory, setPriceHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_price_history_v1')) || [];
    } catch { return []; }
  });

  const [employees, setEmployees] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_employees_v1')) || INITIAL_EMPLOYEES;
    } catch { return INITIAL_EMPLOYEES; }
  });

  const [customers, setCustomers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_customers_v1')) || INITIAL_CUSTOMERS;
    } catch { return INITIAL_CUSTOMERS; }
  });

  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('anu_erp_applications_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(app => ({
          ...app,
          documents: (app.documents || []).map(d => ({
            ...d,
            dataUrl: d.dataUrl || createSampleDocPreviewDataUrl(d.name, `Applicant: ${app.customerName} | ${app.serviceName}`)
          }))
        }));
      }
    } catch { /* fallback */ }
    return INITIAL_APPLICATIONS;
  });

  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_transactions_v1')) || INITIAL_TRANSACTIONS;
    } catch { return INITIAL_TRANSACTIONS; }
  });

  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_expenses_v1')) || INITIAL_EXPENSES;
    } catch { return INITIAL_EXPENSES; }
  });

  const [attendanceLogs, setAttendanceLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_attendance_v1')) || [
        { id: 'ATT-1', employeeId: 'EMP-003', employeeName: 'Anusaya Owner', date: '2026-12-16', checkIn: '09:00 AM', checkOut: 'Active', status: 'PRESENT' },
        { id: 'ATT-2', employeeId: 'EMP-001', employeeName: 'Ramesh Deshmukh', date: '2026-12-16', checkIn: '09:12 AM', checkOut: 'Active', status: 'PRESENT' },
        { id: 'ATT-3', employeeId: 'EMP-002', employeeName: 'Priya Wankhede', date: '2026-12-16', checkIn: '09:25 AM', checkOut: 'Active', status: 'PRESENT' }
      ];
    } catch { return []; }
  });

  const [queueEntries, setQueueEntries] = useState([
    { token: 'T-01', name: 'Vinod Kalbande', mobile: '9822110099', purpose: '7/12 & 8A Extract', counter: 'Counter 2', status: 'SERVING', time: '03:15 PM', createdTimestamp: Date.now() },
    { token: 'T-02', name: 'Sunita Meshram', mobile: '9970112233', purpose: 'Ayushman Card', counter: 'Counter 3', status: 'WAITING', time: '03:22 PM', createdTimestamp: Date.now() },
    { token: 'T-03', name: 'Pravin Choudhary', mobile: '9423556677', purpose: 'PAN Card Correction', counter: 'Counter 2', status: 'WAITING', time: '03:28 PM', createdTimestamp: Date.now() }
  ]);

  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_audit_v1')) || [
        { id: 'AUD-001', timestamp: '2026-12-16 09:00:12', createdTimestamp: Date.now(), actor: 'EMP-003 (Owner)', action: 'SYSTEM_BOOT', details: 'Verified 169 Government Services Catalogue & 30-Day Auto-Cleanup Policy' },
        { id: 'AUD-002', timestamp: '2026-12-16 09:50:04', createdTimestamp: Date.now(), actor: 'EMP-001 (Ramesh)', action: 'APP_CREATED', details: 'Created ANU-2026-000003 (New PAN Card)' }
      ];
    } catch { return []; }
  });

  const [systemSettings, setSystemSettings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anu_erp_settings_v1')) || {
        cafeName: 'ANUSAYA CYBER CAFE',
        address: 'Main Market Road, Belona, Taluka Narkhed, Dist. Nagpur, Maharashtra - 441305',
        gstin: 'URP (Unregistered Small Business)',
        cscId: '472183940012',
        mahaESevaId: 'MH-NGP-NRK-042',
        autoCleanupEnabled: true,
        autoCleanupDays: 30,
        lastAutoCleanupRun: '2026-12-16',
        maxUploadMb: 5,
        openingCash: 2500
      };
    } catch {
      return {
        cafeName: 'ANUSAYA CYBER CAFE',
        address: 'Main Market Road, Belona, Taluka Narkhed, Dist. Nagpur, Maharashtra - 441305',
        gstin: 'URP (Unregistered Small Business)',
        cscId: '472183940012',
        mahaESevaId: 'MH-NGP-NRK-042',
        autoCleanupEnabled: true,
        autoCleanupDays: 30,
        lastAutoCleanupRun: '2026-12-16',
        maxUploadMb: 5,
        openingCash: 2500
      };
    }
  });

  const notify = useCallback((msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 4000);
  }, []);

  const logAudit = useCallback((action, details) => {
    const entry = {
      id: `AUD-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      createdTimestamp: Date.now(),
      actor: currentUser ? `${currentUser.id} (${currentUser.name})` : 'PUBLIC_PORTAL',
      action,
      details
    };
    setAuditLogs(prev => [entry, ...prev].slice(0, 250));
  }, [currentUser]);

  const runAuto30DayCleanup = useCallback((manualTrigger = false) => {
    const cutoffMs = Date.now() - (systemSettings.autoCleanupDays || 30) * 86400000;
    let purgedDocsCount = 0;

    setApplications(prev =>
      prev.map(app => {
        if (app.status !== 'COMPLETED') return app;
        const retainedDocs = app.documents.filter(doc => {
          const docTime = doc.uploadedTimestamp || Date.now();
          if (docTime < cutoffMs) {
            purgedDocsCount += 1;
            return false;
          }
          return true;
        });
        return retainedDocs.length !== app.documents.length ? { ...app, documents: retainedDocs } : app;
      })
    );

    setQueueEntries(prev => prev.filter(q => (q.createdTimestamp || Date.now()) >= cutoffMs || q.status !== 'DONE'));
    setAuditLogs(prev => prev.filter(log => (log.createdTimestamp || Date.now()) >= cutoffMs));

    const todayStr = new Date().toISOString().slice(0, 10);
    setSystemSettings(prev => ({ ...prev, lastAutoCleanupRun: todayStr }));

    if (manualTrigger || purgedDocsCount > 0) {
      logAudit('AUTO_CLEANUP_30_DAYS', `30-Day Retention Cleanup executed. Purged ${purgedDocsCount} expired document(s).`);
      if (manualTrigger) {
        notify(`30-Day Auto-Cleanup Complete! Purged ${purgedDocsCount} expired temporary files.`);
      }
    }
  }, [systemSettings.autoCleanupDays, logAudit, notify]);

  useEffect(() => {
    if (systemSettings.autoCleanupEnabled) {
      runAuto30DayCleanup(false);
    }
  }, [systemSettings.autoCleanupEnabled, runAuto30DayCleanup]);

  useEffect(() => {
    try {
      localStorage.setItem('anu_erp_services_v1', JSON.stringify(services));
      localStorage.setItem('anu_erp_price_history_v1', JSON.stringify(priceHistory));
      localStorage.setItem('anu_erp_employees_v1', JSON.stringify(employees));
      localStorage.setItem('anu_erp_customers_v1', JSON.stringify(customers));
      localStorage.setItem('anu_erp_applications_v1', JSON.stringify(applications));
      localStorage.setItem('anu_erp_transactions_v1', JSON.stringify(transactions));
      localStorage.setItem('anu_erp_expenses_v1', JSON.stringify(expenses));
      localStorage.setItem('anu_erp_attendance_v1', JSON.stringify(attendanceLogs));
      localStorage.setItem('anu_erp_audit_v1', JSON.stringify(auditLogs));
      localStorage.setItem('anu_erp_settings_v1', JSON.stringify(systemSettings));
    } catch (e) {
      console.error('Storage persistence warning:', e);
    }
  }, [services, priceHistory, employees, customers, applications, transactions, expenses, attendanceLogs, auditLogs, systemSettings]);

  const isOwner = currentUser?.role === 'OWNER';

  // ============================================================================
  // 5. MODULE STATES & INTERACTIVE HANDLERS
  // ============================================================================
  const [srvSearch, setSrvSearch] = useState('');
  const [srvLevelFilter, setSrvLevelFilter] = useState('ALL');
  const [srvCategoryFilter, setSrvCategoryFilter] = useState('ALL');
  const [srvFeeFilter, setSrvFeeFilter] = useState('ALL');
  const [srvStatusFilter, setSrvStatusFilter] = useState('ACTIVE');
  const [srvPage, setSrvPage] = useState(1);
  const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);
  const SRV_PER_PAGE = 12;

  const filteredServices = useMemo(() => {
    const q = srvSearch.trim().toLowerCase();
    return services.filter(s => {
      if (srvStatusFilter === 'ACTIVE' && !s.isActive) return false;
      if (srvStatusFilter === 'INACTIVE' && s.isActive) return false;
      if (srvLevelFilter === 'MAHA' && s.govtLevel !== 'Maharashtra Government') return false;
      if (srvLevelFilter === 'INDIA' && s.govtLevel !== 'Central Government') return false;
      if (srvCategoryFilter !== 'ALL' && s.category !== srvCategoryFilter) return false;
      if (srvFeeFilter === 'FREE_GOVT' && s.govtFee > 0) return false;
      if (srvFeeFilter === 'PAID_GOVT' && s.govtFee === 0) return false;
      if (!q) return true;
      return (
        s.id.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.nameHi.includes(q) ||
        s.nameMr.includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [services, srvSearch, srvLevelFilter, srvCategoryFilter, srvFeeFilter, srvStatusFilter]);

  const paginatedServices = useMemo(() => {
    const start = (srvPage - 1) * SRV_PER_PAGE;
    return filteredServices.slice(start, start + SRV_PER_PAGE);
  }, [filteredServices, srvPage]);

  const [editingService, setEditingService] = useState(null);
  const [newServiceModal, setNewServiceModal] = useState(false);
  const [bulkPercent, setBulkPercent] = useState(0);
  const [priceMgmtSearch, setPriceMgmtSearch] = useState('');

  const handleSaveServicePriceOrEdit = (updatedSrv) => {
    if (!isOwner) {
      notify(t.restrictedAccess, 'error');
      return;
    }
    const existing = services.find(s => s.id === updatedSrv.id);
    const total =
      Number(updatedSrv.govtFee || 0) +
      Number(updatedSrv.shopFee || 0) +
      Number(updatedSrv.printingCharge || 0) +
      Number(updatedSrv.scanningCharge || 0) +
      Number(updatedSrv.formFillingCharge || 0) +
      Number(updatedSrv.extraCharges || 0) -
      Number(updatedSrv.discount || 0);

    const finalized = {
      ...updatedSrv,
      govtFee: Number(updatedSrv.govtFee || 0),
      shopFee: Math.max(0, Number(updatedSrv.shopFee || 0)),
      printingCharge: Number(updatedSrv.printingCharge || 0),
      scanningCharge: Number(updatedSrv.scanningCharge || 0),
      formFillingCharge: Number(updatedSrv.formFillingCharge || 0),
      extraCharges: Number(updatedSrv.extraCharges || 0),
      discount: Number(updatedSrv.discount || 0),
      totalPrice: Math.max(0, total),
      updatedAt: new Date().toISOString()
    };

    if (existing && existing.totalPrice !== finalized.totalPrice) {
      setPriceHistory(prev => [
        {
          id: `PH-${Date.now()}`,
          serviceId: finalized.id,
          serviceName: finalized.nameEn,
          oldTotal: existing.totalPrice,
          newTotal: finalized.totalPrice,
          changedBy: `${currentUser.id} (${currentUser.name})`,
          changedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        },
        ...prev
      ]);
    }

    setServices(prev => prev.map(s => (s.id === finalized.id ? finalized : s)));
    logAudit('SERVICE_UPDATED', `Updated ${finalized.id} (${finalized.nameEn}) - New Total ₹${finalized.totalPrice}`);
    setEditingService(null);
    notify(`${finalized.id} की नई कीमत ₹${finalized.totalPrice} सेव हो गई!`);
  };

  const handleQuickAdjustShopFee = (srv, delta) => {
    if (!isOwner) return notify(t.restrictedAccess, 'error');
    const newShopFee = Math.max(0, srv.shopFee + delta);
    handleSaveServicePriceOrEdit({ ...srv, shopFee: newShopFee });
  };

  const handleCreateNewService = (e) => {
    e.preventDefault();
    if (!isOwner) return notify(t.restrictedAccess, 'error');
    const fd = new FormData(e.target);
    const nextNum = services.length + 1;
    const gFee = Number(fd.get('govtFee') || 0);
    const sFee = Number(fd.get('shopFee') || 50);
    const pFee = Number(fd.get('printingCharge') || 10);
    const scFee = Number(fd.get('scanningCharge') || 10);
    const fFee = Number(fd.get('formFillingCharge') || 20);
    const newSrv = {
      id: `SRV-${String(nextNum).padStart(3, '0')}`,
      nameEn: fd.get('nameEn'),
      nameHi: fd.get('nameHi') || fd.get('nameEn'),
      nameMr: fd.get('nameMr') || fd.get('nameEn'),
      category: fd.get('category'),
      subcategory: fd.get('subcategory') || 'General',
      govtLevel: fd.get('govtLevel'),
      state: fd.get('govtLevel') === 'Maharashtra Government' ? 'Maharashtra' : 'All India',
      department: fd.get('department'),
      officialWebsite: fd.get('officialWebsite'),
      directApplicationLink: fd.get('officialWebsite'),
      requiredDocuments: fd.get('requiredDocuments'),
      eligibility: 'As per official government department guidelines.',
      estimatedProcessingTime: fd.get('estimatedProcessingTime') || '7-15 Working Days',
      govtFee: gFee,
      shopFee: sFee,
      printingCharge: pFee,
      scanningCharge: scFee,
      formFillingCharge: fFee,
      extraCharges: 0,
      discount: 0,
      totalPrice: gFee + sFee + pFee + scFee + fFee,
      instructions: fd.get('instructions') || 'Verify all documents prior to submission.',
      isActive: true,
      verificationStatus: 'Verified by Owner',
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setServices(prev => [newSrv, ...prev]);
    logAudit('SERVICE_CREATED', `Added new service ${newSrv.id}: ${newSrv.nameEn}`);
    setNewServiceModal(false);
    notify(`नई सेवा ${newSrv.id} जुड़ गई! कुल सेवाएं: ${services.length + 1}`);
  };

  const [custSearch, setCustSearch] = useState('');
  const handleRegisterCustomer = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const mobile = String(fd.get('mobile') || '').trim();
    const fullName = String(fd.get('fullName') || '').trim();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      notify('Enter a valid 10-digit Indian mobile number.', 'error');
      return;
    }
    const duplicate = customers.find(c => c.mobile === mobile);
    if (duplicate) {
      notify(`Duplicate Prevented: Mobile ${mobile} already belongs to ${duplicate.fullName} (${duplicate.id})`, 'error');
      return;
    }

    const newCust = {
      id: `CUST-2026-${String(customers.length + 1).padStart(4, '0')}`,
      fullName,
      mobile,
      altMobile: String(fd.get('altMobile') || '').trim(),
      address: String(fd.get('address') || '').trim(),
      village: String(fd.get('village') || 'Belona').trim(),
      taluka: String(fd.get('taluka') || 'Narkhed').trim(),
      district: String(fd.get('district') || 'Nagpur').trim(),
      state: 'Maharashtra',
      pinCode: String(fd.get('pinCode') || '441305').trim(),
      dob: String(fd.get('dob') || ''),
      notes: String(fd.get('notes') || '').trim(),
      createdAt: new Date().toISOString()
    };

    setCustomers(prev => [newCust, ...prev]);
    logAudit('CUSTOMER_REGISTERED', `Registered ${newCust.id} - ${newCust.fullName} (${newCust.mobile})`);
    e.target.reset();
    notify(`Customer registered: ${newCust.id}`);
    setActiveTab('applications');
  };

  const [appCustomerId, setAppCustomerId] = useState('');
  const [appServiceId, setAppServiceId] = useState('SRV-001');
  const [appCustomDiscount, setAppCustomDiscount] = useState(0);
  const [appInitialPaid, setAppInitialPaid] = useState(0);
  const [appPayMode, setAppPayMode] = useState('CASH');
  const [appIsAdvance, setAppIsAdvance] = useState(false);
  const [selectedAppDetail, setSelectedAppDetail] = useState(null);

  const selectedServiceForNewApp = useMemo(
    () => services.find(s => s.id === appServiceId) || services[0],
    [services, appServiceId]
  );

  const handleCreateApplication = (e) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === appCustomerId);
    if (!cust) {
      notify('Please select a registered customer first.', 'error');
      return;
    }
    const srv = selectedServiceForNewApp;
    const discountAllowed = isOwner ? Number(appCustomDiscount || 0) : 0;
    const finalTotal = Math.max(0, srv.totalPrice - discountAllowed);
    const paid = Math.min(finalTotal, Math.max(0, Number(appInitialPaid || 0)));

    const seq = String(applications.length + 1).padStart(6, '0');
    const newApp = {
      id: `APP-2026-${seq}`,
      trackingId: `ANU-2026-${seq}`,
      customerId: cust.id,
      customerName: cust.fullName,
      customerMobile: cust.mobile,
      serviceId: srv.id,
      serviceName: srv.nameEn,
      employeeId: currentUser.id,
      registrationDate: new Date().toISOString().slice(0, 10),
      status: 'RECEIVED',
      govtRefNumber: '',
      expectedCompletionDate: new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10),
      deliveryStatus: 'PENDING',
      missingDocuments: '',
      customerInstructions: 'Application logged at Anusaya Cyber Cafe. Track online with Tracking ID.',
      priceSnapshot: {
        govtFee: srv.govtFee,
        shopFee: srv.shopFee,
        printingCharge: srv.printingCharge,
        scanningCharge: srv.scanningCharge,
        formFillingCharge: srv.formFillingCharge,
        discount: discountAllowed,
        totalPrice: finalTotal
      },
      paidAmount: paid,
      isAdvanceOnly: appIsAdvance,
      documents: [],
      timeline: [
        { step: 'Registered at Counter', time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }), done: true },
        { step: 'Documents Verified', time: 'Pending', done: false },
        { step: 'Submitted on Govt Portal', time: 'Pending', done: false },
        { step: 'Certificate Approved', time: 'Pending', done: false },
        { step: 'Handed Over to Customer', time: 'Pending', done: false }
      ]
    };

    setApplications(prev => [newApp, ...prev]);

    if (paid > 0) {
      const txn = {
        id: `TXN-2026-${String(transactions.length + 1).padStart(4, '0')}`,
        date: new Date().toISOString().slice(0, 10),
        type: appIsAdvance ? 'ADVANCE_COLLECTION' : 'EARNED_REVENUE',
        category: appIsAdvance ? 'Advance Deposit (Liability)' : 'Service + Govt Fee',
        applicationId: newApp.id,
        customerId: cust.id,
        customerName: cust.fullName,
        amount: paid,
        govtFeePart: appIsAdvance ? 0 : Math.min(paid, srv.govtFee),
        shopRevenuePart: appIsAdvance ? 0 : Math.max(0, paid - srv.govtFee),
        mode: appPayMode,
        recordedBy: currentUser.id,
        note: `${appIsAdvance ? 'Advance' : 'Payment'} for ${srv.nameEn} (${newApp.trackingId})`
      };
      setTransactions(prev => [txn, ...prev]);
    }

    logAudit('APPLICATION_CREATED', `Created ${newApp.trackingId} for ${cust.fullName} | Total ₹${finalTotal}`);
    setAppInitialPaid(0);
    setAppCustomDiscount(0);
    notify(`Application Created: ${newApp.trackingId}`);
  };

  const handleUpdateApplication = (appId, updates) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id !== appId) return app;
        const next = { ...app, ...updates };
        if (updates.status) {
          const stepIndexMap = {
            RECEIVED: 0,
            DOCS_VERIFIED: 1,
            SUBMITTED_GOVT: 2,
            APPROVED: 3,
            COMPLETED: 4
          };
          const idx = stepIndexMap[updates.status] ?? 0;
          next.timeline = next.timeline.map((tItem, i) =>
            i <= idx
              ? { ...tItem, done: true, time: tItem.done ? tItem.time : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) }
              : tItem
          );
          if (updates.status === 'COMPLETED') {
            next.deliveryStatus = 'DELIVERED';
          }
        }
        if (selectedAppDetail?.id === appId) {
          setSelectedAppDetail(next);
        }
        return next;
      })
    );
    logAudit('APPLICATION_UPDATED', `Updated ${appId}: ${JSON.stringify(updates)}`);
    notify('Application updated successfully');
  };

  const handleDocumentUpload = (appId, file) => {
    if (!file) return;
    const allowed = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    if (!allowed.includes(file.type)) {
      notify('Invalid file type! Only PDF, JPG, JPEG, and PNG are permitted.', 'error');
      return;
    }
    if (file.size > systemSettings.maxUploadMb * 1024 * 1024) {
      notify(`File exceeds maximum size limit of ${systemSettings.maxUploadMb} MB.`, 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const fileDataUrl = ev.target?.result;
      const newDoc = {
        id: `DOC-${Date.now().toString().slice(-5)}`,
        name: file.name,
        type: file.type,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        verified: false,
        uploadedBy: `${currentUser.id} (${currentUser.name})`,
        uploadedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        uploadedTimestamp: Date.now(),
        retentionDays: systemSettings.autoCleanupDays || 30,
        dataUrl: fileDataUrl
      };
      setApplications(prev =>
        prev.map(app => {
          if (app.id !== appId) return app;
          const updated = { ...app, documents: [...app.documents, newDoc] };
          if (selectedAppDetail?.id === appId) setSelectedAppDetail(updated);
          return updated;
        })
      );
      logAudit('DOCUMENT_UPLOADED', `Uploaded ${file.name} (${newDoc.size}) to ${appId} by ${currentUser.id}`);
      notify(`दस्तावेज़ "${file.name}" अपलोड हो गया! अब EMP-002 और सभी स्टाफ इसे देख सकते हैं।`);
    };
    reader.readAsDataURL(file);
  };

  const handleToggleVerifyDocument = (appId, docId) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id !== appId) return app;
        const updatedDocs = app.documents.map(d =>
          d.id === docId ? { ...d, verified: !d.verified, verifiedBy: currentUser.id } : d
        );
        const updatedApp = { ...app, documents: updatedDocs };
        if (selectedAppDetail?.id === appId) setSelectedAppDetail(updatedApp);
        return updatedApp;
      })
    );
    logAudit('DOCUMENT_VERIFIED', `${currentUser.id} verified/toggled document ${docId} on ${appId}`);
    notify('Document verification status updated!');
  };

  const handleOpenDocumentPreview = (doc, app) => {
    logAudit('DOCUMENT_VIEWED', `${currentUser.id} opened preview for ${doc.name} (${app.trackingId})`);
    setPreviewDocModal({ doc, app });
  };

  const [trackIdInput, setTrackIdInput] = useState('ANU-2026-000001');
  const [trackMobileLast4, setTrackMobileLast4] = useState('3456');
  const [trackedResult, setTrackedResult] = useState(null);
  const [trackError, setTrackError] = useState('');

  const handlePublicTrackSearch = (e) => {
    e.preventDefault();
    setTrackError('');
    const cleanId = trackIdInput.trim().toUpperCase();
    const cleanLast4 = trackMobileLast4.trim();
    const found = applications.find(a => a.trackingId.toUpperCase() === cleanId);
    if (!found) {
      setTrackedResult(null);
      setTrackError('Tracking ID not found. Please check your receipt.');
      return;
    }
    if (!found.customerMobile.endsWith(cleanLast4) || cleanLast4.length !== 4) {
      setTrackedResult(null);
      setTrackError('Mobile verification failed. Enter the last 4 digits of registered mobile number.');
      return;
    }
    setTrackedResult({
      trackingId: found.trackingId,
      serviceName: found.serviceName,
      registrationDate: found.registrationDate,
      status: found.status,
      expectedCompletionDate: found.expectedCompletionDate,
      deliveryStatus: found.deliveryStatus,
      missingDocuments: found.missingDocuments,
      customerInstructions: found.customerInstructions,
      timeline: found.timeline
    });
  };

  const metrics = useMemo(() => {
    const today = '2026-12-16';
    const totalCustomers = customers.length;
    const totalApps = applications.length;
    const todayApps = applications.filter(a => a.registrationDate === today).length;
    const pendingApps = applications.filter(a => a.status !== 'COMPLETED').length;
    const completedApps = applications.filter(a => a.status === 'COMPLETED').length;

    const earnedTxns = transactions.filter(t => t.type === 'EARNED_REVENUE');
    const advanceTxns = transactions.filter(t => t.type === 'ADVANCE_COLLECTION');
    const refundTxns = transactions.filter(t => t.type === 'REFUND');

    const totalEarnedCollection = earnedTxns.reduce((sum, t) => sum + t.amount, 0);
    const todayRevenue = earnedTxns.filter(t => t.date === today).reduce((sum, t) => sum + t.amount, 0);
    const shopNetRevenue = earnedTxns.reduce((sum, t) => sum + t.shopRevenuePart, 0);
    const govtFeeCollected = earnedTxns.reduce((sum, t) => sum + t.govtFeePart, 0);
    const advanceHeld = advanceTxns.reduce((sum, t) => sum + t.amount, 0);
    const totalRefunds = refundTxns.reduce((sum, t) => sum + t.amount, 0);

    const approvedExpenses = expenses.filter(e => e.status === 'APPROVED').reduce((sum, e) => sum + e.amount, 0);
    const pendingApprovals = expenses.filter(e => e.status === 'PENDING_APPROVAL').length;

    const cashIn = transactions.filter(t => t.mode === 'CASH' && t.type !== 'REFUND').reduce((s, t) => s + t.amount, 0);
    const cashOut = expenses.filter(e => e.mode === 'CASH' && e.status === 'APPROVED').reduce((s, e) => s + e.amount, 0)
      + refundTxns.filter(t => t.mode === 'CASH').reduce((s, t) => s + t.amount, 0);
    const cashInHand = systemSettings.openingCash + cashIn - cashOut;

    const upiCollection = transactions.filter(t => t.mode === 'UPI' && t.type !== 'REFUND').reduce((s, t) => s + t.amount, 0);
    const pendingCustomerBalances = applications.reduce((s, a) => s + Math.max(0, a.priceSnapshot.totalPrice - a.paidAmount), 0);
    const netOperatingIncome = shopNetRevenue - approvedExpenses;

    return {
      totalCustomers,
      totalApps,
      todayApps,
      pendingApps,
      completedApps,
      totalEarnedCollection,
      todayRevenue,
      shopNetRevenue,
      govtFeeCollected,
      advanceHeld,
      totalRefunds,
      approvedExpenses,
      pendingApprovals,
      cashInHand,
      upiCollection,
      pendingCustomerBalances,
      netOperatingIncome
    };
  }, [customers, applications, transactions, expenses, systemSettings.openingCash]);

  const handleExportFullBackup = () => {
    const backupPayload = {
      system: 'ANUSAYA CYBER CAFE ERP',
      version: '2.3.0-DOC-PREVIEW-FIXED',
      exportedAt: new Date().toISOString(),
      exportedBy: currentUser.id,
      counts: {
        services: services.length,
        customers: customers.length,
        applications: applications.length,
        transactions: transactions.length
      },
      data: {
        services,
        priceHistory,
        employees,
        customers,
        applications,
        transactions,
        expenses,
        attendanceLogs,
        auditLogs,
        systemSettings
      }
    };
    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Anusaya_ERP_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    logAudit('BACKUP_EXPORTED', `Full JSON database backup downloaded (${services.length} services)`);
    notify('Complete ERP JSON Backup downloaded!');
  };

  const handleRestoreBackup = (e) => {
    if (!isOwner) return notify(t.restrictedAccess, 'error');
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.data || !Array.isArray(parsed.data.services)) {
          throw new Error('Invalid Anusaya ERP backup structure');
        }
        setServices(parsed.data.services);
        if (parsed.data.customers) setCustomers(parsed.data.customers);
        if (parsed.data.applications) setApplications(parsed.data.applications);
        if (parsed.data.transactions) setTransactions(parsed.data.transactions);
        if (parsed.data.expenses) setExpenses(parsed.data.expenses);
        if (parsed.data.employees) setEmployees(parsed.data.employees);
        logAudit('BACKUP_RESTORED', `Restored database from ${file.name}`);
        notify('Database restored successfully from backup!');
      } catch (err) {
        notify(`Restore failed: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleExportServicesCSV = () => {
    const headers = ['Service_ID', 'Name_English', 'Name_Hindi', 'Name_Marathi', 'Level', 'Department', 'Govt_Fee', 'Shop_Fee', 'Total_Price', 'Official_URL', 'Active'];
    const rows = services.map(s => [
      s.id, `"${s.nameEn}"`, `"${s.nameHi}"`, `"${s.nameMr}"`, s.govtLevel, `"${s.department}"`, s.govtFee, s.shopFee, s.totalPrice, s.officialWebsite, s.isActive
    ]);
    const csv = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Anusaya_169_Govt_Services_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('169 Government Services exported to Excel-ready CSV!');
  };

  const handleEmployeeLogin = (e) => {
    e.preventDefault();
    if (failedAttempts >= 5) {
      setLoginError('Account temporarily locked due to 5 failed PIN attempts.');
      return;
    }
    const emp = employees.find(x => x.id === loginEmpId && x.active);
    if (!emp || emp.pin !== loginPin) {
      setFailedAttempts(prev => prev + 1);
      setLoginError('Invalid Employee ID or Security PIN.');
      logAudit('LOGIN_FAILED', `Failed login attempt for ${loginEmpId}`);
      return;
    }
    setCurrentUser(emp);
    setFailedAttempts(0);
    setLoginPin('');
    setLoginError('');
    setLoginModalOpen(false);
    logAudit('LOGIN_SUCCESS', `${emp.id} (${emp.name}) logged in as ${emp.role}`);
    notify(`Logged in as ${emp.name} (${emp.roleLabel})`);
    if (emp.role !== 'OWNER' && ['serviceMgmt', 'priceMgmt', 'employees', 'backup', 'auditLogs', 'settings'].includes(activeTab)) {
      setActiveTab('applications');
    }
  };

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard, ownerOnly: false },
    { id: 'applications', label: t.applications, icon: FileText, badge: applications.length, ownerOnly: false },
    { id: 'govtServices', label: t.govtServices, icon: Globe, badge: services.length, ownerOnly: false },
    { id: 'newCustomer', label: t.newCustomer, icon: UserPlus, ownerOnly: false },
    { id: 'customers', label: t.customers, icon: Users, badge: customers.length, ownerOnly: false },
    { id: 'tracking', label: t.tracking, icon: Search, ownerOnly: false },
    { id: 'payments', label: t.payments, icon: Receipt, ownerOnly: false },
    { id: 'expenses', label: t.expenses, icon: Wallet, ownerOnly: false },
    { id: 'accounting', label: t.accounting, icon: PieChartIcon, ownerOnly: false },
    { id: 'crowdMgmt', label: t.crowdMgmt, icon: QrCode, ownerOnly: false },
    { id: 'attendance', label: t.attendance, icon: Clock, ownerOnly: false },
    { id: 'priceMgmt', label: t.priceMgmt, icon: IndianRupee, ownerOnly: true },
    { id: 'serviceMgmt', label: t.serviceMgmt, icon: Settings, ownerOnly: true },
    { id: 'employees', label: t.employees, icon: ShieldCheck, ownerOnly: true },
    { id: 'reports', label: t.reports, icon: BarChart3, ownerOnly: true },
    { id: 'backup', label: t.backup, icon: Database, ownerOnly: true },
    { id: 'auditLogs', label: t.auditLogs, icon: Lock, ownerOnly: true },
    { id: 'settings', label: t.settings, icon: Building2, ownerOnly: true }
  ];

  const visibleNav = navItems.filter(item => !item.ownerOnly || isOwner);

  const revenueTrendData = [
    { day: '11 Dec', revenue: 1450, expense: 300 },
    { day: '12 Dec', revenue: 1890, expense: 250 },
    { day: '13 Dec', revenue: 2150, expense: 400 },
    { day: '14 Dec', revenue: 1720, expense: 150 },
    { day: '15 Dec', revenue: 2480, expense: 450 },
    { day: '16 Dec', revenue: metrics.todayRevenue + 1650, expense: 320 }
  ];

  const categoryBreakdownData = [
    { name: 'Certificates (Aaple Sarkar)', value: 42 },
    { name: 'Land Records (7/12)', value: 28 },
    { name: 'PAN / Aadhaar / Voter', value: 35 },
    { name: 'MahaDBT & Exams', value: 24 },
    { name: 'Udyam / GST / FSSAI', value: 18 }
  ];
  const PIE_COLORS = ['#0f766e', '#0284c7', '#d97706', '#7c3aed', '#059669'];

  const filteredPriceServices = useMemo(() => {
    const q = priceMgmtSearch.trim().toLowerCase();
    if (!q) return services;
    return services.filter(s =>
      s.id.toLowerCase().includes(q) ||
      s.nameEn.toLowerCase().includes(q) ||
      s.nameHi.includes(q) ||
      s.nameMr.includes(q)
    );
  }, [services, priceMgmtSearch]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row font-sans transition-colors">

        {toastMessage && (
          <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-sm font-medium transition-all ${
            toastMessage.type === 'error'
              ? 'bg-rose-600 text-white border-rose-500'
              : 'bg-emerald-700 text-white border-emerald-600'
          }`}>
            {toastMessage.type === 'error' ? <AlertCircle className="w-5 h-5 shrink-0" /> : <CheckCircle2 className="w-5 h-5 shrink-0" />}
            <span>{toastMessage.msg}</span>
          </div>
        )}

        <header className="lg:hidden sticky top-0 z-30 bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <div className="font-bold text-sm tracking-wide text-amber-400">{t.brand}</div>
              <div className="text-[11px] text-slate-300">169 Govt Services ERP</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-slate-800 text-xs text-white px-2 py-1.5 rounded-lg border border-slate-700"
            >
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
              <option value="en">EN</option>
            </select>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-800">
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-slate-900 text-slate-200 flex flex-col border-r border-slate-800 transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <div className="p-5 border-b border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-teal-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg">
                अ
              </div>
              <div>
                <h1 className="font-extrabold text-base text-white tracking-tight leading-tight">{t.brand}</h1>
                <p className="text-[11px] text-teal-300 mt-0.5">{t.subtitle}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700/70">
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                30-Day Auto-Clean
              </span>
              <span className="text-slate-300 font-mono">{services.length} Services</span>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-950/50'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                      active ? 'bg-teal-800 text-amber-200' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-slate-800 bg-slate-950/60">
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60">
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">{currentUser.name}</div>
                <div className="text-[11px] text-amber-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> {currentUser.id} • {currentUser.roleLabel}
                </div>
              </div>
              <button
                onClick={() => setLoginModalOpen(true)}
                title="Switch Employee / Owner Login"
                className="px-2.5 py-1.5 rounded-lg bg-slate-700 hover:bg-teal-600 text-white text-xs font-semibold transition"
              >
                Switch
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 flex flex-col min-w-0">
          <div className="hidden lg:flex items-center justify-between px-6 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={srvSearch}
                  onChange={(e) => {
                    setSrvSearch(e.target.value);
                    if (activeTab !== 'govtServices' && e.target.value.length > 1) {
                      setActiveTab('govtServices');
                    }
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-teal-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs px-3 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-semibold border border-teal-200 dark:border-teal-800">
                Active: {currentUser.id} ({currentUser.roleLabel})
              </span>

              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                {[
                  { code: 'hi', label: 'हिंदी' },
                  { code: 'mr', label: 'मराठी' },
                  { code: 'en', label: 'English' }
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                      lang === l.code
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                title="Toggle Theme"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">

            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">{t.dashboard}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Belona, Nagpur Branch • Logged in as <strong>{currentUser.name} ({currentUser.id})</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setActiveTab('applications')}
                      className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
                    >
                      <FileText className="w-4 h-4" /> आवेदन एवं दस्तावेज़ देखें (Applications)
                    </button>
                    {isOwner && (
                      <button
                        onClick={() => setActiveTab('priceMgmt')}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-extrabold flex items-center gap-2 shadow-sm"
                      >
                        <IndianRupee className="w-4 h-4" /> कीमत बदलें (Price)
                      </button>
                    )}
                    <button
                      onClick={() => setActiveTab('govtServices')}
                      className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-2"
                    >
                      <Globe className="w-4 h-4 text-amber-400" /> {services.length} Govt Services
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                      <span>{t.totalCustomers}</span>
                      <Users className="w-4 h-4 text-teal-600" />
                    </div>
                    <div className="mt-2 text-3xl font-black">{metrics.totalCustomers}</div>
                    <div className="mt-1 text-xs text-emerald-600 font-medium">100% Deduplicated CRM</div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                      <span>{t.pendingApps} / {t.completedApps}</span>
                      <FileText className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="mt-2 text-3xl font-black">
                      {metrics.pendingApps} <span className="text-lg text-slate-400 font-normal">/ {metrics.completedApps}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Total Logged: {metrics.totalApps} Applications</div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                      <span>{t.cashInHand}</span>
                      <Wallet className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="mt-2 text-3xl font-black text-emerald-600">₹{metrics.cashInHand.toLocaleString('en-IN')}</div>
                    <div className="mt-1 text-xs text-slate-500">UPI Collected: ₹{metrics.upiCollection.toLocaleString('en-IN')}</div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                      <span>{t.advanceHeld}</span>
                      <AlertCircle className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="mt-2 text-3xl font-black text-indigo-600">₹{metrics.advanceHeld.toLocaleString('en-IN')}</div>
                    <div className="mt-1 text-xs text-slate-500">Separated from Earned Revenue</div>
                  </div>
                </div>

                {isOwner && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-700 to-teal-900 text-white shadow-md">
                      <div className="text-xs uppercase text-teal-200 font-semibold">Shop Net Service Revenue</div>
                      <div className="text-2xl font-black mt-1">₹{metrics.shopNetRevenue.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-teal-200 mt-1">Govt Fee Pass-through: ₹{metrics.govtFeeCollected}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-md">
                      <div className="text-xs uppercase text-slate-300 font-semibold">Net Operating Income (Profit)</div>
                      <div className="text-2xl font-black mt-1 text-amber-400">₹{metrics.netOperatingIncome.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-slate-300 mt-1">After ₹{metrics.approvedExpenses} Approved Expenses</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                      <div className="text-xs uppercase text-slate-500 font-semibold">Pending Customer Balance</div>
                      <div className="text-2xl font-black mt-1 text-rose-600">₹{metrics.pendingCustomerBalances.toLocaleString('en-IN')}</div>
                      <div className="text-xs text-slate-500 mt-1">{metrics.pendingApprovals} Expense Approval(s) Pending</div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 className="font-bold text-base mb-4">Daily Collection vs Operating Expenses (₹ INR)</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueTrendData}>
                          <defs>
                            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0d9488" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} />
                          <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="revenue" name="Collection (₹)" stroke="#0d9488" strokeWidth={2.5} fill="url(#revGrad)" />
                          <Area type="monotone" dataKey="expense" name="Expenses (₹)" stroke="#e11d48" strokeWidth={2} fillOpacity={0} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 className="font-bold text-base mb-4">Service Demand Mix</h3>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={categoryBreakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={78} paddingAngle={3}>
                            {categoryBreakdownData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: '11px' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base">Live Application Queue & Document Access</h3>
                    <button onClick={() => setActiveTab('applications')} className="text-xs font-semibold text-teal-600 hover:underline">
                      View All Applications →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="py-2.5 px-3">Tracking ID</th>
                          <th className="py-2.5 px-3">Customer</th>
                          <th className="py-2.5 px-3">Service</th>
                          <th className="py-2.5 px-3">Docs</th>
                          <th className="py-2.5 px-3">Status</th>
                          <th className="py-2.5 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {applications.slice(0, 5).map(app => (
                          <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="py-3 px-3 font-mono font-bold text-teal-700 dark:text-teal-400">{app.trackingId}</td>
                            <td className="py-3 px-3">
                              <div className="font-semibold">{app.customerName}</div>
                              <div className="text-xs text-slate-500">{app.customerMobile}</div>
                            </td>
                            <td className="py-3 px-3 max-w-xs truncate">{app.serviceName}</td>
                            <td className="py-3 px-3 font-bold text-xs text-indigo-600">
                              {app.documents.length} File(s)
                            </td>
                            <td className="py-3 px-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                app.status === 'COMPLETED'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : app.status === 'DOCS_PENDING'
                                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right">
                              <button
                                onClick={() => setSelectedAppDetail(app)}
                                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"
                              >
                                View Docs ({app.documents.length})
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'govtServices' && (
              <div className="space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-extrabold tracking-tight">ANUSAYA GOVERNMENT SERVICES DIRECTORY</h2>
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-xs font-bold">
                        {services.length} Verified
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Official Maharashtra Government & Central Government Portals • Verified Links & Dynamic Pricing
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={handleExportServicesCSV}
                      className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50"
                    >
                      <Download className="w-4 h-4 text-teal-600" /> Export CSV ({services.length})
                    </button>
                    {isOwner && (
                      <button
                        onClick={() => setNewServiceModal(true)}
                        className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Add New Service
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="md:col-span-2 relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={srvSearch}
                        onChange={(e) => { setSrvSearch(e.target.value); setSrvPage(1); }}
                        placeholder="Search by English, हिंदी, मराठी, Service ID (SRV-001), or Department..."
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:border-teal-500"
                      />
                    </div>

                    <select
                      value={srvLevelFilter}
                      onChange={(e) => { setSrvLevelFilter(e.target.value); setSrvPage(1); }}
                      className="px-3 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    >
                      <option value="ALL">All Government Levels ({services.length})</option>
                      <option value="MAHA">Maharashtra Government ({services.filter(s => s.govtLevel === 'Maharashtra Government').length})</option>
                      <option value="INDIA">Central Government ({services.filter(s => s.govtLevel === 'Central Government').length})</option>
                    </select>

                    <select
                      value={srvCategoryFilter}
                      onChange={(e) => { setSrvCategoryFilter(e.target.value); setSrvPage(1); }}
                      className="px-3 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    >
                      <option value="ALL">All Categories</option>
                      <option value="Certificates">Certificates</option>
                      <option value="Land Records">Land Records (7/12 & 8A)</option>
                      <option value="Documents">Documents (PAN/Aadhaar/Voter/DL)</option>
                      <option value="Education">Education & Scholarships</option>
                      <option value="Recruitment">Recruitment & Exams</option>
                      <option value="Agriculture">Agriculture & Farmers</option>
                      <option value="Business">Business (Udyam/GST/FSSAI)</option>
                      <option value="Financial">Financial & Tax & EPFO</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'ALL', label: 'All Fees' },
                        { id: 'FREE_GOVT', label: '₹0 Govt Fee Schemes' },
                        { id: 'PAID_GOVT', label: 'Paid Govt Challan' }
                      ].map(f => (
                        <button
                          key={f.id}
                          onClick={() => { setSrvFeeFilter(f.id); setSrvPage(1); }}
                          className={`px-3 py-1 rounded-lg font-semibold border transition ${
                            srvFeeFilter === f.id
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                    <div className="text-slate-500 font-medium">
                      Showing <strong>{filteredServices.length}</strong> matching verified services
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginatedServices.map(srv => (
                    <div
                      key={srv.id}
                      className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-teal-500/70 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {srv.id}
                          </span>
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            srv.govtLevel === 'Maharashtra Government'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                          }`}>
                            {srv.govtLevel === 'Maharashtra Government' ? 'Maharashtra Govt' : 'Central Govt'}
                          </span>
                        </div>

                        <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                          {lang === 'hi' ? srv.nameHi : lang === 'mr' ? srv.nameMr : srv.nameEn}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{srv.nameEn}</p>
                        <p className="text-[11px] text-teal-700 dark:text-teal-400 font-medium mt-1.5">
                          {srv.department}
                        </p>

                        <div className="mt-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs space-y-1">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Govt Challan Fee:</span>
                            <span className="font-semibold">₹{srv.govtFee}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Cafe Service + Print/Scan:</span>
                            <span className="font-semibold">₹{srv.totalPrice - srv.govtFee}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-1 text-sm font-extrabold text-teal-700 dark:text-teal-400">
                            <span>Total Customer Fee:</span>
                            <span>₹{srv.totalPrice}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <a
                          href={srv.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1 text-slate-700 dark:text-slate-200"
                        >
                          Official Portal <ExternalLink className="w-3 h-3" />
                        </a>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedServiceDetail(srv)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold"
                          >
                            Docs
                          </button>
                          <button
                            onClick={() => {
                              setAppServiceId(srv.id);
                              setActiveTab('applications');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"
                          >
                            Apply →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <span className="text-xs text-slate-500">
                    Page <strong>{srvPage}</strong> of <strong>{Math.max(1, Math.ceil(filteredServices.length / SRV_PER_PAGE))}</strong>
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={srvPage <= 1}
                      onClick={() => setSrvPage(p => Math.max(1, p - 1))}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </button>
                    <button
                      disabled={srvPage >= Math.ceil(filteredServices.length / SRV_PER_PAGE)}
                      onClick={() => setSrvPage(p => p + 1)}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'newCustomer' && (
              <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h2 className="text-xl font-extrabold mb-1">{t.newCustomer}</h2>
                <p className="text-xs text-slate-500 mb-6">
                  Automatic Unique ID generation (CUST-2026-XXXX) with duplicate mobile protection.
                </p>
                <form onSubmit={handleRegisterCustomer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Full Name (As per Aadhaar) *</label>
                    <input name="fullName" required placeholder="e.g. Rajeshwar Vitthalrao Thakre" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Primary Mobile Number (10 Digits) *</label>
                    <input name="mobile" required maxLength={10} placeholder="98XXXXXXXX" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Alternate Mobile</label>
                    <input name="altMobile" maxLength={10} placeholder="Optional" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Village / Town</label>
                    <input name="village" defaultValue="Belona" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Taluka & District</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input name="taluka" defaultValue="Narkhed" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                      <input name="district" defaultValue="Nagpur" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">PIN Code</label>
                    <input name="pinCode" defaultValue="441305" maxLength={6} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Date of Birth</label>
                    <input type="date" name="dob" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Street / Ward Address</label>
                    <input name="address" placeholder="Ward No., Landmark" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Internal Notes</label>
                    <input name="notes" placeholder="e.g. Caste category, farmer status, preferred contact time" className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                  </div>
                  <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                    <button type="submit" className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow">
                      Save Customer & Proceed to Application
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'customers' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-2xl font-extrabold">{t.customers} ({customers.length})</h2>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={custSearch}
                      onChange={(e) => setCustSearch(e.target.value)}
                      placeholder="Search name, mobile, village..."
                      className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm"
                    />
                    <button
                      onClick={() => setActiveTab('newCustomer')}
                      className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-bold flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Add
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/80 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Customer ID</th>
                        <th className="py-3 px-4">Full Name</th>
                        <th className="py-3 px-4">Mobile</th>
                        <th className="py-3 px-4">Village / Taluka</th>
                        <th className="py-3 px-4">Applications</th>
                        <th className="py-3 px-4 text-right">Ledger Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {customers
                        .filter(c =>
                          c.fullName.toLowerCase().includes(custSearch.toLowerCase()) ||
                          c.mobile.includes(custSearch) ||
                          c.village.toLowerCase().includes(custSearch.toLowerCase())
                        )
                        .map(c => {
                          const custApps = applications.filter(a => a.customerId === c.id);
                          const due = custApps.reduce((s, a) => s + Math.max(0, a.priceSnapshot.totalPrice - a.paidAmount), 0);
                          return (
                            <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                              <td className="py-3 px-4 font-mono font-bold text-teal-600">{c.id}</td>
                              <td className="py-3 px-4 font-semibold">{c.fullName}</td>
                              <td className="py-3 px-4 font-mono">{c.mobile}</td>
                              <td className="py-3 px-4">{c.village}, {c.taluka}</td>
                              <td className="py-3 px-4">{custApps.length} Application(s)</td>
                              <td className="py-3 px-4 text-right font-bold">
                                {due > 0 ? <span className="text-rose-600">Due ₹{due}</span> : <span className="text-emerald-600">Settled ₹0</span>}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <h3 className="font-extrabold text-base mb-4 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-teal-600" /> Create New Service Application (Historical Price Locked)
                  </h3>
                  <form onSubmit={handleCreateApplication} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Select Customer *</label>
                      <select
                        required
                        value={appCustomerId}
                        onChange={(e) => setAppCustomerId(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
                      >
                        <option value="">-- Choose Registered Customer --</option>
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.fullName} ({c.mobile})</option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Select Government Service (169 Directory) *</label>
                      <select
                        value={appServiceId}
                        onChange={(e) => setAppServiceId(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
                      >
                        {services.filter(s => s.isActive).map(s => (
                          <option key={s.id} value={s.id}>
                            [{s.id}] {s.nameEn} — ₹{s.totalPrice} (Govt ₹{s.govtFee})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                        Initial Payment (Total: ₹{Math.max(0, selectedServiceForNewApp.totalPrice - (isOwner ? appCustomDiscount : 0))})
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={selectedServiceForNewApp.totalPrice}
                        value={appInitialPaid}
                        onChange={(e) => setAppInitialPaid(Number(e.target.value))}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Payment Mode</label>
                      <select
                        value={appPayMode}
                        onChange={(e) => setAppPayMode(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
                      >
                        <option value="CASH">Cash</option>
                        <option value="UPI">UPI (PhonePe / GPay / Paytm)</option>
                        <option value="BANK_TRANSFER">Bank Transfer</option>
                        <option value="CARD">Card</option>
                      </select>
                    </div>

                    {isOwner && (
                      <div>
                        <label className="block text-xs font-bold uppercase text-amber-600 mb-1">Owner Discount (₹)</label>
                        <input
                          type="number"
                          min={0}
                          max={selectedServiceForNewApp.shopFee}
                          value={appCustomDiscount}
                          onChange={(e) => setAppCustomDiscount(Number(e.target.value))}
                          className="w-full px-3 py-2.5 rounded-xl bg-amber-50 dark:bg-slate-800 border border-amber-300 dark:border-slate-700 text-sm"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-2 py-2">
                      <input
                        id="advCheck"
                        type="checkbox"
                        checked={appIsAdvance}
                        onChange={(e) => setAppIsAdvance(e.target.checked)}
                        className="w-4 h-4 accent-teal-600"
                      />
                      <label htmlFor="advCheck" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Record as Advance Deposit (Liability)
                      </label>
                    </div>

                    <div>
                      <button type="submit" className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow">
                        Generate ANU Tracking ID
                      </button>
                    </div>
                  </form>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Tracking ID</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Service & Govt Ref</th>
                        <th className="py-3 px-4">Workflow Status</th>
                        <th className="py-3 px-4">Documents</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {applications.map(app => {
                        const srvObj = services.find(s => s.id === app.serviceId);
                        return (
                          <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-4">
                              <div className="font-mono font-bold text-teal-600">{app.trackingId}</div>
                              <div className="text-[11px] text-slate-400">{app.registrationDate}</div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-bold">{app.customerName}</div>
                              <div className="text-xs text-slate-500">{app.customerMobile}</div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-medium max-w-xs truncate">{app.serviceName}</div>
                              <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                                {app.govtRefNumber ? `Ref: ${app.govtRefNumber}` : 'No Govt Ref Yet'}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={app.status}
                                onChange={(e) => handleUpdateApplication(app.id, { status: e.target.value })}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                              >
                                <option value="RECEIVED">1. RECEIVED</option>
                                <option value="DOCS_PENDING">2. DOCS PENDING</option>
                                <option value="DOCS_VERIFIED">3. DOCS VERIFIED</option>
                                <option value="SUBMITTED_GOVT">4. SUBMITTED ON GOVT PORTAL</option>
                                <option value="APPROVED">5. APPROVED</option>
                                <option value="COMPLETED">6. COMPLETED & HANDOVER</option>
                              </select>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                app.documents.length > 0
                                  ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {app.documents.length} Doc(s)
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right space-x-1.5">
                              {srvObj && (
                                <a
                                  href={srvObj.officialWebsite}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-xs font-bold"
                                >
                                  Portal <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <button
                                onClick={() => setSelectedAppDetail(app)}
                                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1"
                              >
                                <Eye className="w-3.5 h-3.5" /> View Docs ({app.documents.length})
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'tracking' && (
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-teal-950 text-white shadow-xl">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                    <ShieldCheck className="w-4 h-4" /> Public Citizen Verification Portal
                  </div>
                  <h2 className="text-2xl font-extrabold">Track Your Application Status</h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Enter your Anusaya Tracking ID and the last 4 digits of your registered mobile number.
                  </p>

                  <form onSubmit={handlePublicTrackSearch} className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={trackIdInput}
                      onChange={(e) => setTrackIdInput(e.target.value)}
                      placeholder="ANU-2026-000001"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 font-mono text-sm outline-none focus:border-amber-400"
                    />
                    <input
                      type="text"
                      maxLength={4}
                      value={trackMobileLast4}
                      onChange={(e) => setTrackMobileLast4(e.target.value)}
                      placeholder="Last 4 Digits Mobile"
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 font-mono text-sm outline-none focus:border-amber-400"
                    />
                    <button type="submit" className="py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm">
                      Track Status
                    </button>
                  </form>
                  {trackError && <p className="mt-3 text-xs text-rose-300 font-semibold">{trackError}</p>}
                </div>

                {trackedResult && (
                  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
                      <div>
                        <span className="text-xs font-mono font-bold text-teal-600">{trackedResult.trackingId}</span>
                        <h3 className="text-lg font-extrabold">{trackedResult.serviceName}</h3>
                        <p className="text-xs text-slate-500">Registered: {trackedResult.registrationDate} • Expected: {trackedResult.expectedCompletionDate}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 text-xs font-extrabold">
                        {trackedResult.status}
                      </span>
                    </div>

                    {trackedResult.missingDocuments && (
                      <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
                        <strong>Action Required (Missing Documents):</strong> {trackedResult.missingDocuments}
                      </div>
                    )}

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs">
                      <strong>Instructions:</strong> {trackedResult.customerInstructions}
                    </div>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase text-slate-500">Live Progress Timeline</h4>
                      {trackedResult.timeline.map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                            step.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                          }`}>
                            {step.done ? '✓' : i + 1}
                          </div>
                          <div>
                            <div className={`text-sm font-bold ${step.done ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                              {step.step}
                            </div>
                            <div className="text-xs text-slate-500">{step.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {(activeTab === 'serviceMgmt' || activeTab === 'priceMgmt') && (
              !isOwner ? (
                <div className="p-8 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center text-rose-700 dark:text-rose-300 font-bold">
                  <ShieldAlert className="w-10 h-10 mx-auto mb-2" />
                  {t.restrictedAccess}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold">
                        {activeTab === 'priceMgmt' ? 'Owner Easy Price Control (कीमत कम-ज्यादा करें)' : 'Owner Service Directory Management'}
                      </h2>
                      <p className="text-xs text-slate-500">
                        सीधे +10 / -10 दबाएं या पूरी रेट लिस्ट एडिट करें। पुराने ग्राहकों के बिल सुरक्षित रहेंगे।
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setNewServiceModal(true)}
                        className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> + Add New Service ({services.length + 1})
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Search Any of {services.length} Services to Edit Price</label>
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={priceMgmtSearch}
                          onChange={(e) => setPriceMgmtSearch(e.target.value)}
                          placeholder="Type Caste, PAN, 7/12, SRV-001..."
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
                        />
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm">Bulk % Shop Fee Update</div>
                        <div className="text-xs text-slate-500">एक साथ सभी सेवाओं की दुकान फीस बढ़ाएं/घटाएं</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={bulkPercent}
                          onChange={(e) => setBulkPercent(Number(e.target.value))}
                          placeholder="10"
                          className="w-20 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border text-sm font-bold"
                        />
                        <span className="text-sm font-bold">%</span>
                        <button
                          onClick={() => {
                            if (!bulkPercent) return;
                            setServices(prev => prev.map(s => {
                              const newShop = Math.max(0, Math.round(s.shopFee * (1 + bulkPercent / 100)));
                              const newTotal = s.govtFee + newShop + s.printingCharge + s.scanningCharge + s.formFillingCharge + s.extraCharges - s.discount;
                              return { ...s, shopFee: newShop, totalPrice: newTotal };
                            }));
                            logAudit('BULK_PRICE_UPDATE', `Adjusted shop fees by ${bulkPercent}% across all services`);
                            notify(`सभी सेवाओं की दुकान फीस ${bulkPercent}% बदल दी गई!`);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                        >
                          Apply %
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                        <tr>
                          <th className="py-3 px-4">ID</th>
                          <th className="py-3 px-4">Service Name</th>
                          <th className="py-3 px-4">Govt Fee</th>
                          <th className="py-3 px-4">Quick Shop Fee (-10 / +10)</th>
                          <th className="py-3 px-4">Total Price</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Full Edit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredPriceServices.slice(0, 40).map(s => (
                          <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-4 font-mono text-xs font-bold">{s.id}</td>
                            <td className="py-3 px-4">
                              <div className="font-bold max-w-xs truncate">{s.nameHi}</div>
                              <div className="text-xs text-slate-500 max-w-xs truncate">{s.nameEn}</div>
                            </td>
                            <td className="py-3 px-4">₹{s.govtFee}</td>
                            <td className="py-3 px-4">
                              <div className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                                <button
                                  onClick={() => handleQuickAdjustShopFee(s, -10)}
                                  className="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-extrabold text-xs"
                                  title="₹10 कम करें"
                                >
                                  -10
                                </button>
                                <span className="px-2 font-mono font-bold text-xs">₹{s.shopFee}</span>
                                <button
                                  onClick={() => handleQuickAdjustShopFee(s, 10)}
                                  className="px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-extrabold text-xs"
                                  title="₹10 बढ़ाएं"
                                >
                                  +10
                                </button>
                              </div>
                            </td>
                            <td className="py-3 px-4 font-extrabold text-teal-600 text-base">₹{s.totalPrice}</td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() => handleSaveServicePriceOrEdit({ ...s, isActive: !s.isActive })}
                                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                  s.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {s.isActive ? 'Active' : 'Inactive'}
                              </button>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => setEditingService({ ...s })}
                                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"
                              >
                                Edit All Fees / Link
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {priceHistory.length > 0 && (
                    <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <h3 className="font-bold text-sm mb-3">Immutable Price Change Audit History</h3>
                      <div className="space-y-2 text-xs">
                        {priceHistory.map(ph => (
                          <div key={ph.id} className="flex justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
                            <span><strong>{ph.serviceId}</strong> ({ph.serviceName}): ₹{ph.oldTotal} → <strong className="text-teal-600">₹{ph.newTotal}</strong></span>
                            <span className="text-slate-500">{ph.changedBy} • {ph.changedAt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}

            {activeTab === 'payments' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-extrabold">{t.payments}</h2>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Transaction ID</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Classification</th>
                        <th className="py-3 px-4">Mode</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                        <th className="py-3 px-4 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {transactions.map(txn => (
                        <tr key={txn.id}>
                          <td className="py-3 px-4 font-mono font-bold text-xs">{txn.id}</td>
                          <td className="py-3 px-4 text-xs">{txn.date}</td>
                          <td className="py-3 px-4 font-semibold">{txn.customerName}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              txn.type === 'ADVANCE_COLLECTION'
                                ? 'bg-indigo-100 text-indigo-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {txn.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs">{txn.mode}</td>
                          <td className="py-3 px-4 text-right font-extrabold">₹{txn.amount}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => window.print()}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold inline-flex items-center gap-1"
                            >
                              <Printer className="w-3.5 h-3.5" /> Print
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'expenses' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <h3 className="font-bold text-base mb-4">Record Cafe Operating Expense</h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.target);
                      const exp = {
                        id: `EXP-2026-${String(expenses.length + 1).padStart(3, '0')}`,
                        date: new Date().toISOString().slice(0, 10),
                        category: fd.get('category'),
                        amount: Number(fd.get('amount')),
                        mode: fd.get('mode'),
                        description: fd.get('description'),
                        enteredBy: currentUser.id,
                        status: isOwner ? 'APPROVED' : 'PENDING_APPROVAL',
                        approvedBy: isOwner ? currentUser.id : ''
                      };
                      setExpenses(prev => [exp, ...prev]);
                      logAudit('EXPENSE_LOGGED', `${exp.id}: ₹${exp.amount} (${exp.category})`);
                      e.target.reset();
                      notify(isOwner ? 'Expense approved & recorded' : 'Expense submitted for Owner approval');
                    }}
                    className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
                      <select name="category" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm">
                        <option>Paper & Stationery</option>
                        <option>Ink & Toner</option>
                        <option>Electricity Bill</option>
                        <option>Internet / Broadband</option>
                        <option>Shop Rent</option>
                        <option>Maintenance</option>
                        <option>Employee Salary</option>
                        <option>Transport / Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Amount (₹)</label>
                      <input type="number" name="amount" required min={1} className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Mode</label>
                      <select name="mode" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm">
                        <option value="CASH">Cash</option>
                        <option value="UPI">UPI</option>
                        <option value="BANK">Bank Transfer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
                      <input name="description" required placeholder="Bill / Vendor details" className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm" />
                    </div>
                    <div className="sm:col-span-4 flex justify-end">
                      <button type="submit" className="px-5 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-sm">
                        Save Expense Entry
                      </button>
                    </div>
                  </form>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">ID</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Description</th>
                        <th className="py-3 px-4">Amount</th>
                        <th className="py-3 px-4">Status</th>
                        {isOwner && <th className="py-3 px-4 text-right">Owner Approval</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {expenses.map(exp => (
                        <tr key={exp.id}>
                          <td className="py-3 px-4 font-mono text-xs">{exp.id}</td>
                          <td className="py-3 px-4 text-xs">{exp.date}</td>
                          <td className="py-3 px-4 font-semibold">{exp.category}</td>
                          <td className="py-3 px-4 text-xs">{exp.description}</td>
                          <td className="py-3 px-4 font-bold text-rose-600">₹{exp.amount}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              exp.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {exp.status}
                            </span>
                          </td>
                          {isOwner && (
                            <td className="py-3 px-4 text-right">
                              {exp.status !== 'APPROVED' && (
                                <button
                                  onClick={() => {
                                    setExpenses(prev => prev.map(x => x.id === exp.id ? { ...x, status: 'APPROVED', approvedBy: currentUser.id } : x));
                                    logAudit('EXPENSE_APPROVED', `Owner approved ${exp.id} (₹${exp.amount})`);
                                    notify(`Expense ${exp.id} approved`);
                                  }}
                                  className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                                >
                                  Approve
                                </button>
                              )}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'accounting' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="text-lg font-extrabold border-b border-slate-200 dark:border-slate-800 pb-2">
                    Profit & Loss Statement (Accrual-Separated)
                  </h3>
                  <div className="flex justify-between text-sm">
                    <span>Gross Earned Customer Collections:</span>
                    <span className="font-bold">₹{metrics.totalEarnedCollection}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>Less: Govt Portal Challans Collected:</span>
                    <span>- ₹{metrics.govtFeeCollected}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-teal-700 dark:text-teal-400 border-t pt-2">
                    <span>Net Cafe Service Revenue:</span>
                    <span>₹{metrics.shopNetRevenue}</span>
                  </div>
                  <div className="flex justify-between text-sm text-rose-600">
                    <span>Less: Approved Operating Expenses:</span>
                    <span>- ₹{metrics.approvedExpenses}</span>
                  </div>
                  <div className="flex justify-between text-lg font-black border-t border-slate-300 dark:border-slate-700 pt-3">
                    <span>Net Operating Profit:</span>
                    <span className="text-emerald-600">₹{metrics.netOperatingIncome}</span>
                  </div>
                  <div className="mt-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-xs text-indigo-800 dark:text-indigo-200">
                    <strong>Accounting Safeguard:</strong> ₹{metrics.advanceHeld} held in Advance Customer Deposits is excluded from Profit until applications are submitted.
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="text-lg font-extrabold border-b border-slate-200 dark:border-slate-800 pb-2">
                    Daily Shift Cash Drawer Reconciliation
                  </h3>
                  <div className="flex justify-between text-sm">
                    <span>Opening Cash Float:</span>
                    <span className="font-bold">₹{systemSettings.openingCash}</span>
                  </div>
                  <div className="flex justify-between text-sm text-emerald-600">
                    <span>+ Cash Collections (Earned + Advance):</span>
                    <span>+ ₹{transactions.filter(t => t.mode === 'CASH').reduce((s, t) => s + t.amount, 0)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-rose-600">
                    <span>- Cash Expenses Paid:</span>
                    <span>- ₹{expenses.filter(e => e.mode === 'CASH' && e.status === 'APPROVED').reduce((s, e) => s + e.amount, 0)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-black border-t border-slate-300 dark:border-slate-700 pt-3">
                    <span>Expected Physical Cash in Drawer:</span>
                    <span className="text-teal-600">₹{metrics.cashInHand}</span>
                  </div>
                  <button
                    onClick={() => {
                      logAudit('SHIFT_CLOSED', `Shift cash closed at ₹${metrics.cashInHand} by ${currentUser.id}`);
                      notify(`Shift closed & verified at ₹${metrics.cashInHand}`);
                    }}
                    className="w-full mt-3 py-2.5 rounded-xl bg-slate-900 dark:bg-teal-600 text-white font-bold text-sm"
                  >
                    Verify & Close Today&apos;s Cash Shift
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'crowdMgmt' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
                  <h3 className="font-extrabold text-base">Customer QR Walk-in Token</h3>
                  <div className="w-44 h-44 mx-auto p-3 bg-white rounded-2xl border-2 border-slate-900 flex items-center justify-center">
                    <QrCode className="w-36 h-36 text-slate-900" />
                  </div>
                  <p className="text-xs text-slate-500">
                    Scan at Belona Counter or issue instant walk-in token below.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.target);
                      const nextToken = `T-${String(queueEntries.length + 1).padStart(2, '0')}`;
                      setQueueEntries(prev => [
                        ...prev,
                        {
                          token: nextToken,
                          name: fd.get('qName'),
                          mobile: fd.get('qMobile'),
                          purpose: fd.get('qPurpose'),
                          counter: 'Counter 2',
                          status: 'WAITING',
                          time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                          createdTimestamp: Date.now()
                        }
                      ]);
                      e.target.reset();
                      notify(`Token ${nextToken} issued!`);
                    }}
                    className="space-y-2 text-left"
                  >
                    <input name="qName" required placeholder="Visitor Name" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                    <input name="qMobile" required placeholder="Mobile Number" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                    <input name="qPurpose" required placeholder="Service Needed (e.g. 7/12, PAN)" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                    <button type="submit" className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-sm">
                      Issue Walk-In Token
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-base">Live Counter Queue ({queueEntries.filter(q => q.status !== 'DONE').length} Active)</h3>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      Crowd Status: Moderate (~10 Min Wait)
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {queueEntries.map((q, idx) => (
                      <div key={q.token} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1.5 rounded-xl bg-slate-900 text-amber-400 font-mono font-black text-sm">
                            {q.token}
                          </span>
                          <div>
                            <div className="font-bold text-sm">{q.name} <span className="text-xs text-slate-400">({q.mobile})</span></div>
                            <div className="text-xs text-slate-500">{q.purpose} • {q.counter} • {q.time}</div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            const nextState = q.status === 'WAITING' ? 'SERVING' : 'DONE';
                            setQueueEntries(prev => prev.map((item, i) => i === idx ? { ...item, status: nextState } : item));
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                            q.status === 'SERVING'
                              ? 'bg-amber-500 text-slate-950'
                              : q.status === 'DONE'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        >
                          {q.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'employees' && isOwner && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <h3 className="font-extrabold text-base mb-1">नया कर्मचारी जोड़ें (Add Unlimited Staff)</h3>
                  <p className="text-xs text-slate-500 mb-4">कर्मचारी का नाम, भूमिका (Role), काउंटर और 4-अंकों का PIN डालकर जोड़ें।</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const fd = new FormData(e.target);
                      const role = fd.get('role');
                      const newEmp = {
                        id: `EMP-${String(employees.length + 1).padStart(3, '0')}`,
                        name: fd.get('name'),
                        role,
                        roleLabel: role === 'ENTRY_OPERATOR' ? 'Entry Operator' : 'Form Operator',
                        mobile: fd.get('mobile'),
                        pin: fd.get('pin'),
                        counter: fd.get('counter') || 'Counter 4',
                        branch: 'Belona Main Branch',
                        salary: Number(fd.get('salary') || 10000),
                        active: true,
                        joinedDate: new Date().toISOString().slice(0, 10)
                      };
                      setEmployees(prev => [...prev, newEmp]);
                      logAudit('EMPLOYEE_ADDED', `Owner added ${newEmp.id} (${newEmp.name}) as ${newEmp.role}`);
                      e.target.reset();
                      notify(`कर्मचारी ${newEmp.name} (${newEmp.id}) जुड़ गया!`);
                    }}
                    className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
                  >
                    <input name="name" required placeholder="पूरा नाम (Full Name)" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                    <select name="role" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
                      <option value="ENTRY_OPERATOR">Entry Operator (ग्राहक/फीस)</option>
                      <option value="FORM_OPERATOR">Form Operator (फॉर्म भरना)</option>
                    </select>
                    <input name="mobile" required placeholder="Mobile Number" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                    <input name="pin" required maxLength={4} placeholder="4-Digit PIN (e.g. 4444)" className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm font-mono" />
                    <button type="submit" className="py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm">
                      + Add Staff
                    </button>
                  </form>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">ID</th>
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Security PIN</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Owner Controls</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {employees.map(emp => (
                        <tr key={emp.id}>
                          <td className="py-3 px-4 font-mono font-bold">{emp.id}</td>
                          <td className="py-3 px-4 font-semibold">{emp.name}</td>
                          <td className="py-3 px-4">{emp.roleLabel}</td>
                          <td className="py-3 px-4 font-mono font-bold text-teal-600">{emp.pin}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              emp.active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {emp.active ? 'Active' : 'Inactive (Blocked)'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                const newPin = prompt(`${emp.name} के लिए नया 4-अंकों का PIN डालें:`, emp.pin);
                                if (newPin && /^\d{4}$/.test(newPin)) {
                                  setEmployees(prev => prev.map(x => x.id === emp.id ? { ...x, pin: newPin } : x));
                                  logAudit('EMP_PIN_CHANGED', `Owner updated PIN for ${emp.id}`);
                                  notify(`${emp.name} का नया PIN सेव हो गया!`);
                                } else if (newPin !== null) {
                                  notify('कृपया सही 4-अंकों का नंबर डालें', 'error');
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold"
                            >
                              Change PIN
                            </button>
                            {emp.role !== 'OWNER' && (
                              <button
                                onClick={() => {
                                  setEmployees(prev => prev.map(x => x.id === emp.id ? { ...x, active: !x.active } : x));
                                  logAudit('EMP_STATUS_TOGGLED', `Toggled active status for ${emp.id}`);
                                  notify(`${emp.name} की स्थिति बदल दी गई!`);
                                }}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold text-white ${
                                  emp.active ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                                }`}
                              >
                                {emp.active ? 'Deactivate' : 'Activate'}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-extrabold">{t.attendance}</h2>
                  <button
                    onClick={() => {
                      const entry = {
                        id: `ATT-${Date.now().toString().slice(-4)}`,
                        employeeId: currentUser.id,
                        employeeName: currentUser.name,
                        date: new Date().toISOString().slice(0, 10),
                        checkIn: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                        checkOut: 'Active',
                        status: 'PRESENT'
                      };
                      setAttendanceLogs(prev => [entry, ...prev]);
                      notify('Attendance check-in logged!');
                    }}
                    className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-bold"
                  >
                    + Mark Check-In ({currentUser.id})
                  </button>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Employee</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Check-In</th>
                        <th className="py-3 px-4">Check-Out</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {attendanceLogs.map(a => (
                        <tr key={a.id}>
                          <td className="py-3 px-4 font-bold">{a.employeeName} ({a.employeeId})</td>
                          <td className="py-3 px-4">{a.date}</td>
                          <td className="py-3 px-4">{a.checkIn}</td>
                          <td className="py-3 px-4">{a.checkOut}</td>
                          <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">{a.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'reports' && isOwner && (
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h2 className="text-xl font-extrabold">Business Intelligence & Employee Performance</h2>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { emp: 'EMP-001 (Ramesh)', entries: 18, collections: 2450 },
                      { emp: 'EMP-002 (Priya)', entries: 24, collections: 3120 },
                      { emp: 'EMP-003 (Owner)', entries: 12, collections: 1980 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                      <XAxis dataKey="emp" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="collections" name="Collections Handled (₹)" fill="#0d9488" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {activeTab === 'backup' && isOwner && (
              <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
                <h2 className="text-xl font-extrabold">Zero-Cost Local & Cloud Backup / Restore</h2>
                <p className="text-xs text-slate-500">
                  Export a complete JSON snapshot of all {services.length} services, customers, applications, accounting ledgers, and audit logs before running monthly cleanup. Store on Google Drive or USB drive at ₹0 cost.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={handleExportFullBackup}
                    className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download Full ERP Backup (.JSON)
                  </button>
                  <label className="px-5 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm flex items-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" /> Restore from Backup File
                    <input type="file" accept=".json" onChange={handleRestoreBackup} className="hidden" />
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'auditLogs' && isOwner && (
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <h2 className="text-xl font-extrabold">Immutable Security & Audit Logs</h2>
                <div className="space-y-2 max-h-[520px] overflow-y-auto text-xs font-mono">
                  {auditLogs.map(log => (
                    <div key={log.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-teal-600">[{log.action}]</span> {log.details}
                      </div>
                      <div className="text-slate-500 shrink-0">{log.actor} • {log.timestamp}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && isOwner && (
              <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
                <h2 className="text-xl font-extrabold">Anusaya Cyber Cafe System & 1-Month Auto-Cleanup Settings</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Business Name</label>
                    <input
                      value={systemSettings.cafeName}
                      onChange={(e) => setSystemSettings({ ...systemSettings, cafeName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Auto-Delete Temporary Data (Days)</label>
                    <input
                      type="number"
                      min={1}
                      max={365}
                      value={systemSettings.autoCleanupDays}
                      onChange={(e) => setSystemSettings({ ...systemSettings, autoCleanupDays: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-bold text-teal-600"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Shop Address (Belona, Nagpur)</label>
                    <input
                      value={systemSettings.address}
                      onChange={(e) => setSystemSettings({ ...systemSettings, address: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-extrabold text-sm text-teal-900 dark:text-teal-200">
                        Automatic 1-Month (30 Days) Storage Cleanup Policy
                      </div>
                      <div className="text-xs text-teal-700 dark:text-teal-300 mt-0.5">
                        Automatically deletes temporary uploaded files (PDF/JPG), completed queue tokens, and old logs older than {systemSettings.autoCleanupDays} days.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={systemSettings.autoCleanupEnabled}
                      onChange={(e) => setSystemSettings({ ...systemSettings, autoCleanupEnabled: e.target.checked })}
                      className="w-5 h-5 accent-teal-600"
                    />
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 p-2.5 rounded-xl">
                    <strong>Protected Records (Never Auto-Deleted):</strong> Customer CRM Profiles, 169 Govt Services, and Financial Accounting / Profit & Loss Ledgers remain safe.
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-slate-500">Last Auto-Cleanup Check: <strong>{systemSettings.lastAutoCleanupRun}</strong></span>
                    <button
                      type="button"
                      onClick={() => runAuto30DayCleanup(true)}
                      className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Run 30-Day Cleanup Now
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>

        {/* MODALS */}
        {selectedServiceDetail && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-teal-600">{selectedServiceDetail.id}</span>
                  <h3 className="text-lg font-extrabold">{selectedServiceDetail.nameEn}</h3>
                  <p className="text-xs text-slate-500">{selectedServiceDetail.nameHi} • {selectedServiceDetail.nameMr}</p>
                </div>
                <button onClick={() => setSelectedServiceDetail(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <strong>Required Documents:</strong> {selectedServiceDetail.requiredDocuments}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <strong>Operator Instructions:</strong> {selectedServiceDetail.instructions}
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Est. Time: {selectedServiceDetail.estimatedProcessingTime}</span>
                  <span>Verified: {selectedServiceDetail.lastVerifiedDate}</span>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <a
                  href={selectedServiceDetail.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  Open Official Govt Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => {
                    setAppServiceId(selectedServiceDetail.id);
                    setSelectedServiceDetail(null);
                    setActiveTab('applications');
                  }}
                  className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold"
                >
                  Create Application
                </button>
              </div>
            </div>
          </div>
        )}

        {editingService && isOwner && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Edit Service Pricing ({editingService.id})</h3>
                <button onClick={() => setEditingService(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"><X className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="col-span-2">
                  <label className="font-bold">Official Govt Website URL</label>
                  <input
                    value={editingService.officialWebsite}
                    onChange={(e) => setEditingService({ ...editingService, officialWebsite: e.target.value })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Govt Fee (₹)</label>
                  <input
                    type="number"
                    value={editingService.govtFee}
                    onChange={(e) => setEditingService({ ...editingService, govtFee: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Shop Service Charge (₹)</label>
                  <input
                    type="number"
                    value={editingService.shopFee}
                    onChange={(e) => setEditingService({ ...editingService, shopFee: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Printing Charge (₹)</label>
                  <input
                    type="number"
                    value={editingService.printingCharge}
                    onChange={(e) => setEditingService({ ...editingService, printingCharge: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Scanning Charge (₹)</label>
                  <input
                    type="number"
                    value={editingService.scanningCharge}
                    onChange={(e) => setEditingService({ ...editingService, scanningCharge: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Form Filling Charge (₹)</label>
                  <input
                    type="number"
                    value={editingService.formFillingCharge}
                    onChange={(e) => setEditingService({ ...editingService, formFillingCharge: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
                <div>
                  <label className="font-bold">Service Discount (₹)</label>
                  <input
                    type="number"
                    value={editingService.discount}
                    onChange={(e) => setEditingService({ ...editingService, discount: Number(e.target.value) })}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setEditingService(null)} className="px-4 py-2 rounded-xl border text-xs font-bold">Cancel</button>
                <button onClick={() => handleSaveServicePriceOrEdit(editingService)} className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold">
                  Save & Log Price Change
                </button>
              </div>
            </div>
          </div>
        )}

        {newServiceModal && isOwner && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <form onSubmit={handleCreateNewService} className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold">Add New Government Service (#{services.length + 1})</h3>
                <button type="button" onClick={() => setNewServiceModal(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"><X className="w-4 h-4" /></button>
              </div>
              <input name="nameEn" required placeholder="Service Name (English) *" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input name="nameHi" placeholder="सेवा नाम (हिंदी)" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                <input name="nameMr" placeholder="सेवेचे नाव (मराठी)" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select name="govtLevel" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
                  <option value="Maharashtra Government">Maharashtra Government</option>
                  <option value="Central Government">Central Government</option>
                </select>
                <select name="category" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
                  <option value="Certificates">Certificates</option>
                  <option value="Land Records">Land Records</option>
                  <option value="Documents">Documents</option>
                  <option value="Education">Education</option>
                  <option value="Recruitment">Recruitment</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Business">Business</option>
                  <option value="Financial">Financial</option>
                </select>
              </div>
              <input name="department" required placeholder="Official Department Name *" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              <input name="officialWebsite" required type="url" placeholder="Official Govt Portal URL (https://...) *" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              <input name="requiredDocuments" required placeholder="Required Documents Checklist *" className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              <div className="grid grid-cols-3 gap-2">
                <input name="govtFee" type="number" defaultValue={0} placeholder="Govt Fee ₹" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                <input name="shopFee" type="number" defaultValue={60} placeholder="Shop Fee ₹" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
                <input name="formFillingCharge" type="number" defaultValue={30} placeholder="Form Fee ₹" className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setNewServiceModal(false)} className="px-4 py-2 rounded-xl border text-xs font-bold">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold">Insert Into Database</button>
              </div>
            </form>
          </div>
        )}

        {selectedAppDetail && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <span className="font-mono text-xs font-bold text-teal-600">{selectedAppDetail.trackingId}</span>
                  <h3 className="text-lg font-extrabold">{selectedAppDetail.serviceName}</h3>
                  <p className="text-xs text-slate-500">Customer: {selectedAppDetail.customerName} ({selectedAppDetail.customerMobile})</p>
                </div>
                <button onClick={() => setSelectedAppDetail(null)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"><X className="w-4 h-4" /></button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Government Acknowledgement / Ref No.</label>
                  <input
                    value={selectedAppDetail.govtRefNumber}
                    onChange={(e) => handleUpdateApplication(selectedAppDetail.id, { govtRefNumber: e.target.value })}
                    placeholder="e.g. MH-2026-XXXXXXXX"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Missing Documents Alert (Publicly Visible)</label>
                  <input
                    value={selectedAppDetail.missingDocuments}
                    onChange={(e) => handleUpdateApplication(selectedAppDetail.id, { missingDocuments: e.target.value })}
                    placeholder="Leave blank if complete"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase">
                    Document Vault ({selectedAppDetail.documents.length} Files • Accessible to EMP-001, EMP-002 & Owner)
                  </span>
                  <label className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" /> + Upload PDF / Photo
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleDocumentUpload(selectedAppDetail.id, e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                </div>

                {selectedAppDetail.documents.length === 0 ? (
                  <p className="text-xs text-slate-500">No documents uploaded yet. Click &quot;+ Upload PDF / Photo&quot; above.</p>
                ) : (
                  <div className="space-y-2.5">
                    {selectedAppDetail.documents.map(doc => (
                      <div key={doc.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs">
                        <div>
                          <div className="font-bold text-sm flex items-center gap-2">
                            <span>{doc.name}</span>
                            {doc.verified && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                                ✓ Verified
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {doc.size} • Uploaded: {doc.uploadedAt} • Auto-Delete in {doc.retentionDays}d
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenDocumentPreview(doc, selectedAppDetail)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold inline-flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" /> View / Preview
                          </button>

                          {doc.dataUrl && (
                            <a
                              href={doc.dataUrl}
                              download={doc.name}
                              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold inline-flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> Download
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleVerifyDocument(selectedAppDetail.id, doc.id)}
                            className={`px-2.5 py-1.5 rounded-lg font-bold inline-flex items-center gap-1 ${
                              doc.verified
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" /> {doc.verified ? 'Verified' : 'Verify'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {selectedAppDetail.priceSnapshot.totalPrice > selectedAppDetail.paidAmount && (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 flex items-center justify-between">
                  <span className="text-xs font-bold">
                    Remaining Balance Due: ₹{selectedAppDetail.priceSnapshot.totalPrice - selectedAppDetail.paidAmount}
                  </span>
                  <button
                    onClick={() => {
                      const due = selectedAppDetail.priceSnapshot.totalPrice - selectedAppDetail.paidAmount;
                      handleUpdateApplication(selectedAppDetail.id, { paidAmount: selectedAppDetail.priceSnapshot.totalPrice, isAdvanceOnly: false });
                      setTransactions(prev => [
                        {
                          id: `TXN-2026-${String(prev.length + 1).padStart(4, '0')}`,
                          date: new Date().toISOString().slice(0, 10),
                          type: 'EARNED_REVENUE',
                          category: 'Balance Settlement',
                          applicationId: selectedAppDetail.id,
                          customerId: selectedAppDetail.customerId,
                          customerName: selectedAppDetail.customerName,
                          amount: due,
                          govtFeePart: 0,
                          shopRevenuePart: due,
                          mode: 'CASH',
                          recordedBy: currentUser.id,
                          note: `Balance settled for ${selectedAppDetail.trackingId}`
                        },
                        ...prev
                      ]);
                      notify(`Settled balance ₹${due}`);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                  >
                    Settle Full Balance (Cash)
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {previewDocModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full p-5 border border-slate-200 dark:border-slate-700 space-y-4 shadow-2xl max-h-[92vh] flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <div className="text-xs font-mono font-bold text-teal-600">
                    {previewDocModal.app.trackingId} • Viewed by {currentUser.id} ({currentUser.name})
                  </div>
                  <h3 className="text-base font-extrabold">{previewDocModal.doc.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {previewDocModal.doc.dataUrl && (
                    <a
                      href={previewDocModal.doc.dataUrl}
                      download={previewDocModal.doc.name}
                      className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" /> Download File
                    </a>
                  )}
                  <button
                    onClick={() => setPreviewDocModal(null)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-slate-100 dark:bg-slate-950 rounded-xl p-3 flex items-center justify-center min-h-[340px]">
                {previewDocModal.doc.dataUrl ? (
                  previewDocModal.doc.type === 'application/pdf' ? (
                    <iframe
                      src={previewDocModal.doc.dataUrl}
                      title={previewDocModal.doc.name}
                      className="w-full h-[65vh] rounded-lg border"
                    />
                  ) : (
                    <img
                      src={previewDocModal.doc.dataUrl}
                      alt={previewDocModal.doc.name}
                      className="max-h-[65vh] w-auto object-contain rounded-lg shadow"
                    />
                  )
                ) : (
                  <div className="text-center text-sm text-slate-500 p-8">
                    Preview data unavailable for this legacy file. Please re-upload the document.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {loginModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
            <form onSubmit={handleEmployeeLogin} className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold flex items-center gap-2">
                  <Lock className="w-5 h-5 text-teal-600" /> Staff & Owner Login
                </h3>
                <button type="button" onClick={() => setLoginModalOpen(false)} className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800"><X className="w-4 h-4" /></button>
              </div>
              <p className="text-xs text-slate-500">
                Owner PIN: <code>1111</code> | Entry Operator (EMP-001): <code>2222</code> | Form Operator (EMP-002): <code>3333</code>
              </p>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Select Staff Account</label>
                <select
                  value={loginEmpId}
                  onChange={(e) => setLoginEmpId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
                >
                  {employees.filter(e => e.active).map(e => (
                    <option key={e.id} value={e.id}>{e.id} — {e.name} ({e.roleLabel})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">4-Digit Security PIN</label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder="••••"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-center font-mono text-lg tracking-widest"
                />
              </div>
              {loginError && <p className="text-xs text-rose-600 font-bold">{loginError}</p>}
              <button type="submit" className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm">
                Authenticate Session
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
