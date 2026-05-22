export interface Customer {
  id: string;

  customerId: string;
  customerName: string;
  customerType: string;
 fullName :string;
  status: string;

  profileImage?: string;

  email: string;
  phone: string;
  alternatePhone?: string;
  website?: string;
addressLine1 ?: string;
addressLine2 ?: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;

  salesPerson?: string;
  customerGroup?: string;

  totalOrders?: number;
  totalRevenue?: number;
  lastOrderDate?: string;

  paymentMethod?: string;
  outstandingAmount?: number;
  creditLimit?: number;
  gstNumber?: string;

  lastLogin?: string;
  lastPurchase?: string;

  notes?: string;

  createdOn: string;
  updatedDate?: string;
  createdBy?: string;
}

export interface User {
  id: string;

  userId: string;

  fullName: string;
  username?: string;

  email: string;
  phone: string;

  role: string;
  department?: string;

  status: string;

  password?: string;

  profileImage?: string;

  permissions?: string[];
  accessLevel?: string;

  address?: string;
  city?: string;
  state?: string;
  country?: string;

  totalOrdersManaged?: number;
  assignedCustomers?: number;

  lastLogin?: string;
  lastActivity?: string;
  loginStatus?: string;

  twoFactorEnabled?: boolean;

  notes?: string;

  createdOn: string;
  updatedDate?: string;
  createdBy?: string;
}
export interface Product {
  id: string;
  productName: string;
  brand: string;
  sku: string;
  barcode: string;
  price: number;
  stock?: number;
}


export interface Brand {
  id: string;
  brandId: string;
  brandName: string;
  brandLogo?: string;
  brandType?: "Manufacturer" | "Supplier" | "Distributor" | "Private Label";
  brandGroup:
    | "Premium Brands"
    | "Budget Brands"
    | "Luxury Brands";

  category:
    | "Contact Lens"
    | "Optical Lens"
    | "Frame"
    | "Accessories";

  status: "Active" | "Inactive";
  contactPerson: string;
  email: string;
  phone: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  gstNumber?: string;
  panNumber?: string;
  totalProducts?: number;
  activeProducts?: number;
  totalOrders?: number;
  revenue?: number;
  description?: string;
  notes?: string;
  createdDate: string;
  updatedDate?: string;
  createdBy?: string;
}
export interface BrandGroup {
  id: string;

  groupId: string;
  groupName: string;
  groupType: string;

  status: string;

  description: string;

  parentCategory?: string;
  priorityLevel?: string;
  displayOrder?: number;

  totalBrands?: number;
  activeBrands?: number;
  totalProducts?: number;
  revenueContribution?: number;

  managerName?: string;
  managerEmail?: string;
  managerPhone?: string;

  notes?: string;

  createdOn: string;
  updatedDate?: string;
  createdBy?: string;
}

export interface Category {
  id: string;

  categoryId: string;
  categoryName: string;
  categoryCode: string;

  categoryType: string;
  parentCategory?: string;

  status: string;

  displayOrder?: number;
  priorityLevel?: string;

  totalProducts?: number;
  activeProducts?: number;
  totalBrands?: number;
  revenueContribution?: number;

  stockQuantity?: number;
  lowStockProducts?: number;
  warehouseLocation?: string;

  description: string;
  notes?: string;

  createdOn: string;
  updatedDate?: string;
  createdBy?: string;
}

export interface OrderItem {
  id: string;
  productName: string;
  qty: number;
  price: number;
  tax: number;
  total: number;
}

export interface Order {
  id: string;
  orderNo: string;
  customerName: string;
  email: string;
  phone?: string;

  salesPerson?: string;
  orderSource?: string;
  category?: string;
  brand?: string;
  brandGroup?: string;
  material?: string;
  rimShape?: string;

  productType: string;
  productName?: string;
  productSku?: string;
  productVariant?: string;
  quantity?: number;
  productPrice?: number;

  status?: string;
  paymentStatus?: string;
  deliveryStatus?: string;

  orderDate: string;

  subtotal?: number;
  discount?: number;
  tax?: number;
  shippingCharge?: number;
  totalAmount: number;

  paymentMethod?: string;
  transactionId?: string;
  paidAmount?: number;
  paymentDue?: number;

  shippingPartner?: string;
  trackingNo?: string;
  estimatedDeliveryDate?: string;

  shippingAddress?: string;
  billingAddress?: string;
  notes?: string;
}

export interface RoleType {
  id: string;
  roleName: string;
  description: string;
  permissions: string[];
  totalUsers: number;
  status: string;
  createdOn: string;
}

export interface DashboardStat {
  title: string;
  value: string | number;
  growth:string
}
export interface ContactLens {

  id?: string;

  lensId?: string;

  // BASIC
  productCode: string;

  lensName: string;

  brand: string;

  productType: string;

  powerType: string;

  modality: string;

  material: string;

  // SPECS
  baseCurve: number | "";

  diameter: number | "";

  // FINANCIAL
  hsnCode: string;

  tax: number | "";

  mrp: number | "";

  sellingPrice: number | "";

  discountPrice?: number | "";

  // INVENTORY
  stock: number | "";

  minStockLevel?: number | "";

  warehouseLocation?: string;

  // STATUS
  status:
    | "Active"
    | "Inactive"
    | "Out of Stock";

  // VARIANTS
  variants?: ContactLensVariant[];

  // MEDIA
  thumbnailImage?: string;

  galleryImages?: string[];

  // EXTRA
  description?: string;

  notes?: string;

  // SYSTEM
  createdOn?: string;

  updatedDate?: string;

  createdBy?: string;
}

export interface ReportChartData {
  day: string;
  value: number;
}

export interface ReportChartProps {
  title: string;
  data: ReportChartData[];
  color?: string;
  label:string;
}
export interface Invoice {
  id: string;

  invoiceId: string;
  invoiceNo: string;
  orderNo: string;

  customerName: string;
  email: string;
  phone: string;

  billingAddress: string;
  shippingAddress: string;

  invoiceDate: string;
  dueDate: string;

  invoiceStatus: string;
  paymentStatus: string;

  productName: string;
  productType: string;

  category: string;
  brand: string;
  brandGroup: string;
  material: string;

  quantity: number;
  unitPrice: number;

  tax: number;
  discount: number;

  lineTotal: number;

  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  shippingCharge: number;
  grandTotal: number;

  paidAmount: number;
  balanceDue: number;

  paymentMethod: string;
  transactionId: string;

  notes?: string;

  createdOn: string;
  updatedDate: string;
  createdBy: string;
}


export interface PurchaseOrder {

  id: string;

  purchaseId: string;

  purchaseNo: string;

  supplierInvoiceNo: string;

  vendorName: string;

  supplierName: string;

  email: string;

  phone: string;

  mobile?: string;

  gstNumber?: string;

  billingAddress?: string;

  shippingAddress?: string;

  productName: string;

  brand?: string;

  category?: string;

  quantity: number;

  unitPrice?: number;

  tax?: number;

  discount?: number;

  grandTotal?: number;

  paymentStatus: string;

  status: string;

  orderDate?: string;

  expectedDelivery?: string;

  createdOn?: string;

  createdBy?: string;

  notes?: string;
}
export interface Expense {
  id: string;           
  expenseName: string;
  ledger: string;
  amount: number;
  currency: string;     
  expenseDate: string;
  paymentMethod: string;
  status: string;       
  description: string;  
  
  // Audit Fields
  createdOn: string;    
  createdBy: string;
  
  notes?: string;       
}

export interface Ledger {

  id: string;

  ledgerName: string;

  ledgerGroup: string;

  openingBalance: number;

  balanceType: string;

  currentBalance: number;

  createdOn: string;

  createdBy: string;

  status: string;

  notes: string;
}
// export interface Frame {
//   id: string;
//   frameId: string;
//   frameName: string;
//   skuCode: string;
//   barcode?: string;
//   categoryId: string;
//   category?: string;
//   brand: string;
//   manufacturer:string;
//   material:string;
//   shelfLocation:string;
//   minStockLevel: number | "";
//   variations: FrameVariation[];
//   tax: number | "";
//   costPrice: number | "";
//   modelNumber?: string;
//   rimType:
//     | "Full Rim"
//     | "Half Rim"
//     | "Rimless";
//   rimShape:
//     | "Round"
//     | "Square"
//     | "Rectangle"
//     | "Aviator"
//     | "Cat Eye"
//     | "Oval"
//     | "Wayfarer";
//   gender:
//     | "Men"
//     | "Women"
//     | "Unisex"
//     | "Kids";
//   ageGroup?:
//     | "Adult"
//     | "Teen"
//     | "Kids";
//   frameSize?: string;
//   lensWidth?: number;
//   bridgeWidth?: number;
//   templeLength?: number;
//   /* NEW FIELDS */
//   dbl?: number;
//   templeMaterial?: string;
//   frameWidth?: number;
//   lensHeight?: number;
//   colorCode?: string;
//   frameFrontColor?: string;
//   lensColor?: string;
//   hsnCode?: string;
//   frameType?:
//     | "Optical"
//     | "Sunglasses"
//     | "Computer Glasses"
//     | "Reading Glasses";
//   frameMaterial?:
//     | "Metal"
//     | "Plastic"
//     | "Acetate"
//     | "Titanium"
//     | "TR90";
//   frameColor: string;
//   templeColor?: string;
//   weight?: number;
//   lensTypeSupported?: string[];
//   stockQuantity?: number;
//   lowStockLimit?: number;
//   warehouseLocation?: string;
//   purchasePrice?: number;
//   sellingPrice: number;
//   discountPrice?: number;
//   gstPercentage?: number;
//   status:
//     | "Active"
//     | "Inactive"
//     | "Out of Stock";
//   featuredProduct?: boolean;
//   trendingProduct?: boolean;
//   thumbnailImage: string;
//   galleryImages?: string[];
//   description: string;
//   features?: string[];
//   metaTitle?: string;
//   metaDescription?: string;
//   slug?: string;
//   warrantyPeriod?: string;
//   supplierName?: string;
//   countryOfOrigin?: string;
//   createdOn: string;
//   updatedDate?: string;
//   createdBy?: string;
// }
export interface Material {
  id: string;

  materialId: string;
  materialCode: string;

  materialName: string;

  applicableFor: string;

  purchasePrice: number;
  sellingPrice: number;

  tax: number;
  hsnCode: string;

  stockQuantity: number;
  minimumStockLevel: number;

  warehouseLocation?: string;
  supplierName?: string;

  status: string;

  description?: string;
  notes?: string;

  createdOn: string;
  updatedDate?: string;

  createdBy?: string;
  lastModifiedBy?: string;
}

export interface LedgerGroup {
  id: string;
  groupName: string;
  createdAt: string;
  status: string;
  notes: string;
}


export interface Purchase {
  id: string;
  purchaseId: string;
  purchaseNo: string;

  supplierInvoiceNo?: string;

  supplierName: string;
  email?: string;
  phone: string;
  gstNumber?: string;
  billingAddress: string;

  purchaseDate: string;
  dueDate: string;

  purchaseStatus: "Draft" | "Ordered" | "Received" | "Cancelled";
  paymentStatus: "Paid" | "Pending" | "Partial" | "Overdue";

  productName: string;
  productType: string;
  brand?: string;

  quantity: number;
  unitCost: number;
  tax: number;
  discount: number;
  lineTotal: number;

  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  shippingCharge: number;
  grandTotal: number;
}

export interface SalesTarget {
  id: string;
  targetId: string;       
  salesPersonId: string;  
  salesPersonName: string;
  targetAmount: number;
  achievedAmount: number;
  remainingAmount: number;
  
  dueDate: string;
  month: string;         
  status: string;         
  
  notes: string;
  
  // System Fields
  createdOn: string;
  updatedDate: string;
  createdBy: string;
}

export interface Inventory {
  id: string;
  productName: string;
  sku: string;
  barcode: string;
  brandGroup: string;
  material: string;
  rimShape: string;
  category: string;
  brand: string;
  branch: string;
  stock: number;
  minStock: number;
  unitOfMeasure: string; 
  costPrice: number;
  price: number;
  currency: string;
 status: string; 
  supplier: string;
  location: string; 
   createdOn: string;
  updatedDate: string;
  createdBy: string;
  notes: string;
}

export interface RimShape {

  id: string;

  rimShapeId: string;

  rimShapeCode: string;

  shapeName: string;

  shapeCategory: string;

  applicableFor: string;

  totalProducts: number;

  status:string;

  description: string;

  notes: string;

  createdOn: string;

  updatedDate?: string;

  createdBy?: string;
}

export interface Column {

  key: string;

  label: string;

  align?:
    | "left"
    | "center"
    | "right";

  width?: number | string;
}

export interface Store {
  id: string;
  storeName: string;
  storeCode: string;
  location: string;
  phone: string;
  email: string;
  manager: string;
  status: "Active" | "Inactive";
  createdOn: string;
  
  // Enterprise ERP Fields
  storeType: string;
  gstin: string;
  monthlyTarget: number;
  monthlyRevenue: number;
  totalStaff: number;
  totalSKUs: number;
  inventoryValue: number;
  operatingHours: string;
  capacityLimit: number;
}

// export interface BranchPrice  {
//   location: string;
//   price: number | "";
// }

// export interface FrameVariation {

//   colorCode: string;

//   size: string;

//   dbl: number | "";

//   sku: string;

//   sellingPrice: number | "";

//   templeLength: number | "";

//   launchSeason: string;

//   lensColor: string;

//   frameFrontColor: string;

//   templeColor: string;

//   barcode: string;

//   price:string;

//   branchPricing: BranchPrice[];

//   images: File[];
// }


// / ...
// }











export interface Frame {
  id: string;
  frameId: string;
  frameName: string;
  skuCode: string;
  barcode: string;
  tax: number;
  categoryId: string;
  category: string;
  brand: string;
  modelNumber: string;
  rimType: string;
  rimShape: string;
  gender: string;
  ageGroup: string;
  frameSize: string;
  lensWidth: number;
  bridgeWidth: number;
  templeLength: number;
  dbl: number;
  templeMaterial: string;
  frameWidth: number;
  lensHeight: number;
  colorCode: string;
  frameFrontColor: string;
  lensColor: string;
  hsnCode: string;
  frameType: string;
  frameMaterial: string;
  frameColor: string;
  templeColor: string;
  weight: number;
  lensTypeSupported?: string[];
  stockQuantity: number;
  lowStockLimit: number;
  warehouseLocation?: string;
  purchasePrice: number;
  sellingPrice: number;
  discountPrice?: number;
  gstPercentage?: number;
  status: string;
  featuredProduct?: boolean;
  trendingProduct?: boolean;
  thumbnailImage: string;
  galleryImages?: string[];
  description: string;
  features?: string[];
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  warrantyPeriod?: string;
  supplierName?: string;
  countryOfOrigin?: string;
  createdOn: string;
  updatedDate?: string;
  createdBy?: string;
  variations: FrameVariation[];
  manufacturer?: string 
  material?: string
  shelfLocation?: string
  minStockLevel?: number
  costPrice?: number
  
}

export interface BranchPrice {
  branchId: string;
  branchName: string;
  price: number;
}

export interface VariationImage {

  uid?: string;

  name?: string;

  url: string;

  status?: string;

  file?: File;
}

export interface FrameVariation {
  colorCode: string;
  size: string;
  dbl: number | "";
  sku: string;
  sellingPrice: number | "";
  templeLength: number | "";
  launchSeason: string;
  lensColor: string;
  frameFrontColor: string;
  templeColor: string;
  barcode: string;
  price: string;
  branchPricing: BranchPrice[];
  images: VariationImage[];
}


export interface GRNItem {
  barcode: string;

  productName: string;

  productSku: string;

  category: string;

  brand: string;

  modelNo: string;

  size: string;

  so: string;

  polarised: "Yes" | "No";

  photochromatic: "Yes" | "No";

  clipNo: string;

  mrp: number;

  buyingPrice: number;

  grnQty: number;

  receivedQty: number;

  acceptedQty: number;

  rejectedQty: number;

  batchNo: string;

  manufactureDate: string;

  expiryDate: string;

  taxPercentage: number;

  discount: number;

  totalAmount: number;
}

export interface GRN {
  id: string;

  grnId: string;

  vendorName: string;

  mobileNumber: string;

  address: string;

  gstNumber: string;

  documentNo: string;

  documentDate: string;

  billingMethod: "Invoice" | "DC";

  againstPurchaseOrder: "Yes" | "No";

  purchaseOrderNo: string;

  productType:
    | "Optical Lens"
    | "Frame/Sunglass"
    | "Accessories"
    | "Contact Lens"
    | "Frame/Sunglass_Rx"
    | "Accompaniments";

  entryType:
    | "Combined Entry"
    | "Separate Entry"
    | "Bulk Process";

  barcode: string;

  status:
    | "Draft"
    | "Pending"
    | "Completed"
    | "Cancelled";

  remarks: string;

  notes: string;

  createdOn: string;

  updatedDate: string;

  createdBy: string;

  grnItems: GRNItem[];
}



























export interface FrameFormValues {

  brand: string;

  modelNo: string;

  manufacturer: string;

  gender: string;

  rimType: string;

  rimShape: string;

  lensWidth: number | "";

  lensHeight: number | "";

  bridgeWidth: number | "";

  templeMaterial: string;

  category: string;

  material: string;

  weight: number | "";

  shelfLocation: string;

  hsn: string;

  tax: number | "";

  costPrice: number | "";

  minStockLevel: number | "";

  variations: FrameVariation[];

  images: File[];
}

export interface ContactLensVariant {

  sku: string;

  barcode: string;

  sphericalPower: string;

  cylindricalPower: string;

  axis: string;

  additional: string;

  color: string;

  branchPricing: {

    location: string;

    price: number | "";

  }[];
}
