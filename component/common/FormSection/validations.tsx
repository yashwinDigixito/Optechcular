import * as yup from "yup";



export const categorySchema = yup.object({
  categoryId: yup.string().required("Category ID is required"),
  categoryName: yup.string().required("Category Name is required"),
  categoryCode: yup.string().required("Category Code is required"),
  categoryType: yup.string().required("Category Type is required"),
  parentCategory: yup.string().required("Parent Category is required"),
  status: yup.string().required("Status is required"),
  priorityLevel: yup.string().required("Priority Level is required"),
  description: yup.string().required("Description is required"),

  totalProducts: yup
    .number()
    .typeError("Total Products must be a number")
    .min(0, "Total Products cannot be negative")
    .required("Total Products is required"),

  activeProducts: yup
    .number()
    .typeError("Active Products must be a number")
    .min(0, "Active Products cannot be negative")
    .required("Active Products is required"),

  totalBrands: yup
    .number()
    .typeError("Total Brands must be a number")
    .min(0, "Total Brands cannot be negative")
    .required("Total Brands is required"),

  revenueContribution: yup
    .number()
    .typeError("Revenue Contribution must be a number")
    .min(0, "Revenue Contribution cannot be negative")
    .required("Revenue Contribution is required"),

  stockQuantity: yup
    .number()
    .typeError("Stock Quantity must be a number")
    .min(0, "Stock Quantity cannot be negative")
    .required("Stock Quantity is required"),

  lowStockProducts: yup
    .number()
    .typeError("Low Stock Products must be a number")
    .min(0, "Low Stock Products cannot be negative")
    .required("Low Stock Products is required"),

  displayOrder: yup
    .number()
    .typeError("Display Order must be a number")
    .min(1, "Display Order must be at least 1")
    .required("Display Order is required"),

  warehouseLocation: yup.string().required("Warehouse Location is required"),
  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
});

export const frameValidation = yup.object({
  brand: yup.string().required("Brand is required"),

  modelNo: yup.string().required("Model number is required"),

  rimType: yup.string().required("Rim type is required"),

  rimShape: yup.string().required("Rim shape is required"),

  templeMaterial: yup.string().required("Temple material is required"),

  frontMaterial: yup.string().required("Front material is required"),

  category: yup.string().required("Category is required"),

  gender: yup.string().required("Gender is required"),

  hsn: yup.string().required("HSN code is required"),

  tax: yup
    .number()
    .typeError("Tax must be a number")
    .required("Tax is required"),

  captureSerialNo: yup
    .string()
    .oneOf(["Yes", "No"], "Select Yes or No")
    .required("Capture serial no is required"),

  variations: yup
    .array()
    .of(
      yup.object({
        colorCode: yup.string().required("Colour code is required"),

        size: yup.string().required("Size is required"),

        frameFrontColor: yup
          .string()
          .required("Frame front colour is required"),

        sku: yup.string().required("SKU is required"),

        barcode: yup.string().required("Barcode is required"),

        price: yup
          .number()
          .typeError("SRP must be a number")
          .positive("SRP must be greater than 0")
          .required("SRP is required"),

        buyingPrice: yup
          .number()
          .typeError("Buying price must be a number")
          .min(0, "Buying price cannot be negative")
          .required("Buying price is required"),

        sellingPrice: yup
          .number()
          .typeError("Selling price must be a number")
          .min(0, "Selling price cannot be negative")
          .required("Selling price is required"),
      })
    )
    .min(1, "At least one variation is required"),
});



export const contactLensValidation = yup.object({
  powerType: yup.string().required("Power Type is required"),

  brand: yup.string().required("Brand is required"),

  modality: yup.string().required("Modality is required"),

  productName: yup
    .string()
    .trim()
    .required("Product Name is required"),

  baseCurve: yup
    .string()
    .trim()
    .required("Base Curve is required"),

  diameter: yup
    .string()
    .trim()
    .required("Diameter is required"),

  material: yup
    .string()
    .required("Material is required"),

  productType: yup
    .string()
    .required("Product Type is required"),

  hsnCode: yup
    .string()
    .trim()
    .required("HSN Code is required"),

  taxPercentage: yup
    .string()
    .required("Tax Percentage is required"),

  mrp: yup
    .string()
    .required("MRP is required"),

  buyingPriceAll: yup
    .string()
    .required("Buying Price is required"),

  sellingPriceAll: yup
    .string()
    .required("Selling Price is required"),

  locationPricing: yup.array().of(
    yup.object({
      location: yup
        .string()
        .required("Location is required"),

      buyingPrice: yup
        .string()
        .required("Buying Price is required"),

      sellingPrice: yup
        .string()
        .required("Selling Price is required"),
    })
  ),

  contactLensDetails: yup
    .array()
    .of(
      yup.object({
        skuCode: yup
          .string()
          .trim()
          .required("SKU Code is required"),

        barcode: yup
          .string()
          .trim()
          .required("Barcode is required")
          .matches(
            /^[0-9]{13}$/,
            "Barcode must be 13 digits"
          ),

        sphericalPower: yup
          .string()
          .required("Spherical Power is required"),

        cylindricalPower: yup
          .string()
          .required("Cylindrical Power is required"),

        axis: yup
          .string()
          .required("Axis is required"),

        additional: yup
          .string()
          .required("Additional Power is required"),

        colour: yup
          .string()
          .required("Colour is required"),
      })
    )
    .min(1, "At least one Contact Lens Detail is required"),
});





export const CustomerSchema = yup.object({
  id: yup.string().required("ID is required"),

  customerId: yup.string().required("Customer ID is required"),

  customerName: yup.string().required("Customer Name is required"),

  fullName: yup.string().required("Full Name is required"),

  customerType: yup.string().required("Customer Type is required"),

  status: yup.string().required("Status is required"),

  email: yup
    .string()
    .email("Enter valid email")
    .required("Email is required"),

  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits"),

  alternatePhone: yup
    .string()
    .required("Alternate Phone is required")
    .matches(/^[0-9]{10}$/, "Alternate Phone must be 10 digits"),

  addressLine1: yup.string().required("Address Line 1 is required"),

  addressLine2: yup.string().required("Address Line 2 is required"),

  address: yup.string().required("Address is required"),

  city: yup.string().required("City is required"),

  state: yup.string().required("State is required"),

  country: yup.string().required("Country is required"),

  postalCode: yup
    .string()
    .required("Postal Code is required")
    .matches(/^[0-9]{6}$/, "Postal Code must be 6 digits"),

  salesPerson: yup.string().required("Sales Person is required"),

  customerGroup: yup.string().required("Customer Group is required"),

  totalOrders: yup
    .number()
    .typeError("Total Orders must be a number")
    .min(0, "Total Orders cannot be negative")
    .required("Total Orders is required"),

  totalRevenue: yup
    .number()
    .typeError("Total Revenue must be a number")
    .min(0, "Total Revenue cannot be negative")
    .required("Total Revenue is required"),

  lastOrderDate: yup.string().required("Last Order Date is required"),

  paymentMethod: yup.string().required("Payment Method is required"),

  outstandingAmount: yup
    .number()
    .typeError("Outstanding Amount must be a number")
    .min(0, "Outstanding Amount cannot be negative")
    .required("Outstanding Amount is required"),

  creditLimit: yup
    .number()
    .typeError("Credit Limit must be a number")
    .min(0, "Credit Limit cannot be negative")
    .required("Credit Limit is required"),

  gstNumber: yup
    .string()
    .required("GST Number is required")
    .matches(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{3}$/,
      "Enter valid GST Number"
    ),

  lastLogin: yup.string().required("Last Login is required"),

  lastPurchase: yup.string().required("Last Purchase is required"),

  notes: yup.string().required("Notes is required"),

  createdOn: yup.string().required("Created On is required"),

  updatedDate: yup.string().required("Updated Date is required"),

  createdBy: yup.string().required("Created By is required"),
});

export const brandGroupSchema = yup.object({
  groupId: yup.string().required("Group ID is required"),
  groupName: yup.string().required("Group Name is required"),
  groupType: yup.string().required("Group Type is required"),
  status: yup.string().required("Status is required"),

  description: yup.string().required("Description is required"),
  parentCategory: yup.string().required("Parent Category is required"),
  priorityLevel: yup.string().required("Priority Level is required"),
  displayOrder: yup
    .number()
    .typeError("Display Order must be a number")
    .min(1, "Display Order must be at least 1")
    .required("Display Order is required"),

  totalBrands: yup
    .number()
    .typeError("Total Brands must be a number")
    .min(0, "Total Brands cannot be negative")
    .required("Total Brands is required"),

  activeBrands: yup
    .number()
    .typeError("Active Brands must be a number")
    .min(0, "Active Brands cannot be negative")
    .required("Active Brands is required"),

  totalProducts: yup
    .number()
    .typeError("Total Products must be a number")
    .min(0, "Total Products cannot be negative")
    .required("Total Products is required"),

  revenueContribution: yup
    .number()
    .typeError("Revenue Contribution must be a number")
    .min(0, "Revenue Contribution cannot be negative")
    .required("Revenue Contribution is required"),

  managerName: yup.string().required("Manager Name is required"),

  managerEmail: yup
    .string()
    .email("Enter valid email")
    .required("Manager Email is required"),

  managerPhone: yup
    .string()
    .required("Manager Phone is required")
    .matches(/^[0-9]{10}$/, "Manager Phone must be 10 digits"),

  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
});

  export const profileSchema = yup.object({
    companyName: yup.string().required("Company name is required"),
    ownerName: yup.string().required("Owner name is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    phone: yup.string().required("Phone number is required"),
    address: yup.string().required("Address is required"),
    storeCode: yup.string().required("Store code is required"),
    businessType: yup.string().required("Business type is required"),
    gstNo: yup.string().required("GST number is required"),
    licenseNo: yup.string().required("License number is required"),
    established: yup.string().required("Established year is required"),
  });




export const roleSchema = yup.object({
  roleName: yup
    .string()
    .required("Role Name is required")
    .min(2, "Role Name must be at least 2 characters"),

  status: yup.string().required("Status is required"),

  description: yup
    .string()
    .required("Description is required")
    .min(5, "Description must be at least 5 characters"),

  permissions: yup
    .array()
    .of(yup.string().required())
    .min(1, "Please select at least one permission")
    .required("Permissions are required"),
});





export const salesTargetSchema = yup.object({
  targetId: yup.string().required("Target ID is required"),

  salesPersonId: yup.string().required("Sales Person ID is required"),

  salesPersonName: yup
    .string()
    .required("Sales Person Name is required")
    .min(2, "Sales Person Name must be at least 2 characters"),

  targetAmount: yup
    .number()
    .typeError("Target Amount must be a number")
    .positive("Target Amount must be greater than 0")
    .required("Target Amount is required"),

  achievedAmount: yup
    .number()
    .typeError("Achieved Amount must be a number")
    .min(0, "Achieved Amount cannot be negative")
    .required("Achieved Amount is required"),

  remainingAmount: yup
    .number()
    .typeError("Remaining Amount must be a number"),

  dueDate: yup.string().required("Due Date is required"),

  month: yup.string().required("Month is required"),

  status: yup.string().required("Status is required"),

  notes: yup
    .string()
    .required("Notes is required")
    .min(5, "Notes must be at least 5 characters"),

  createdOn: yup.string().required("Created On is required"),

  updatedDate: yup.string().nullable(),

  createdBy: yup.string().required("Created By is required"),
});


export const storeSchema = yup.object({
  id: yup.string().required("ID is required"),
  storeName: yup.string().required("Store Name is required"),
  storeCode: yup.string().required("Store Code is required"),
  storeType: yup.string().required("Store Type is required"),
  status: yup.string().required("Status is required"),
  createdOn: yup.string().required("Created On is required"),

  manager: yup.string().required("Store Manager Name is required"),
  operatingHours: yup.string().required("Operating Hours is required"),
  phone: yup.string().required("Contact Phone is required"),
  email: yup.string().email("Enter valid email").required("Contact Email is required"),
  location: yup.string().required("Store Address is required"),

  gstin: yup.string().required("GSTIN / Tax ID is required"),

  monthlyTarget: yup
    .number()
    .typeError("Monthly Sales Target must be a number")
    .min(0, "Monthly Sales Target cannot be negative")
    .required("Monthly Sales Target is required"),

  monthlyRevenue: yup
    .number()
    .typeError("Current Month Revenue must be a number")
    .min(0, "Current Month Revenue cannot be negative")
    .required("Current Month Revenue is required"),

  totalStaff: yup
    .number()
    .typeError("Total Staff must be a number")
    .min(0, "Total Staff cannot be negative")
    .required("Total Staff is required"),

  totalSKUs: yup
    .number()
    .typeError("Total SKUs must be a number")
    .min(0, "Total SKUs cannot be negative")
    .required("Total SKUs is required"),

  inventoryValue: yup
    .number()
    .typeError("Inventory Value must be a number")
    .min(0, "Inventory Value cannot be negative")
    .required("Inventory Value is required"),

  capacityLimit: yup
    .number()
    .typeError("Capacity Limit must be a number")
    .min(1, "Capacity Limit must be greater than 0")
    .required("Capacity Limit is required"),
});


  

export const userSchema = yup.object({
  id: yup.string().required("ID is required"),
  userId: yup.string().required("User ID is required"),
  fullName: yup.string().required("Full Name is required"),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),

  role: yup.string().required("Role is required"),
  department: yup.string().required("Department is required"),
  status: yup.string().required("Status is required"),
  password: yup.string().required("Password is required"),
  profileImage: yup.string().required("Profile Image URL is required"),
  permissions: yup.string().required("Permissions is required"),
  accessLevel: yup.string().required("Access Level is required"),

  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  country: yup.string().required("Country is required"),

  totalOrdersManaged: yup
    .number()
    .typeError("Total Orders Managed must be a number")
    .min(0, "Total Orders Managed cannot be negative")
    .required("Total Orders Managed is required"),

  assignedCustomers: yup
    .number()
    .typeError("Assigned Customers must be a number")
    .min(0, "Assigned Customers cannot be negative")
    .required("Assigned Customers is required"),

  lastLogin: yup.string().required("Last Login is required"),
  lastActivity: yup.string().required("Last Activity is required"),
  loginStatus: yup.string().required("Login Status is required"),
  twoFactorEnabled: yup.boolean().required("Two Factor Enabled is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),

  notes: yup.string().required("Notes is required"),
});




export const inventorySchema = yup.object({
  productName: yup.string().required("Product Name is required"),
  sku: yup.string().required("SKU is required"),
  barcode: yup.string().required("Barcode is required"),
  category: yup.string().required("Category is required"),
  brand: yup.string().required("Brand is required"),
  brandGroup: yup.string().required("Brand Group is required"),
  material: yup.string().required("Material is required"),
  rimShape: yup.string().required("Rim Shape is required"),

  branch: yup.string().required("Branch is required"),
  stock: yup
    .number()
    .typeError("Current Stock must be a number")
    .min(0, "Current Stock cannot be negative")
    .required("Current Stock is required"),
  minStock: yup
    .number()
    .typeError("Minimum Stock must be a number")
    .min(0, "Minimum Stock cannot be negative")
    .required("Minimum Stock is required"),
  unitOfMeasure: yup.string().required("Unit of Measure is required"),

  costPrice: yup
    .number()
    .typeError("Cost Price must be a number")
    .positive("Cost Price must be greater than 0")
    .required("Cost Price is required"),
  price: yup
    .number()
    .typeError("Selling Price must be a number")
    .positive("Selling Price must be greater than 0")
    .required("Selling Price is required"),
  currency: yup.string().required("Currency is required"),
  status: yup.string().required("Status is required"),

  supplier: yup.string().required("Supplier is required"),
  location: yup.string().required("Location is required"),
  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
});
   

export const invoiceSchema = yup.object({
  invoiceId: yup.string().required("Invoice ID is required"),
  invoiceNo: yup.string().required("Invoice No is required"),
  orderNo: yup.string().required("Order No is required"),
  customerName: yup.string().required("Customer Name is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  billingAddress: yup.string().required("Billing Address is required"),
  shippingAddress: yup.string().required("Shipping Address is required"),
  invoiceDate: yup.string().required("Invoice Date is required"),
  dueDate: yup.string().required("Due Date is required"),

  invoiceStatus: yup.string().required("Invoice Status is required"),
  paymentStatus: yup.string().required("Payment Status is required"),

  productName: yup.string().required("Product Name is required"),
  productType: yup.string().required("Product Type is required"),
  category: yup.string().required("Category is required"),
  brand: yup.string().required("Brand is required"),
  brandGroup: yup.string().required("Brand Group is required"),
  material: yup.string().required("Material is required"),

  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .positive("Quantity must be greater than 0")
    .required("Quantity is required"),

  unitPrice: yup
    .number()
    .typeError("Unit Price must be a number")
    .positive("Unit Price must be greater than 0")
    .required("Unit Price is required"),

  tax: yup
    .number()
    .typeError("Tax must be a number")
    .min(0, "Tax cannot be negative")
    .required("Tax is required"),

  discount: yup
    .number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be negative")
    .required("Discount is required"),

  lineTotal: yup
    .number()
    .typeError("Line Total must be a number")
    .min(0, "Line Total cannot be negative")
    .required("Line Total is required"),

  subtotal: yup
    .number()
    .typeError("Subtotal must be a number")
    .min(0, "Subtotal cannot be negative")
    .required("Subtotal is required"),

  taxAmount: yup
    .number()
    .typeError("Tax Amount must be a number")
    .min(0, "Tax Amount cannot be negative")
    .required("Tax Amount is required"),

  discountAmount: yup
    .number()
    .typeError("Discount Amount must be a number")
    .min(0, "Discount Amount cannot be negative")
    .required("Discount Amount is required"),

  shippingCharge: yup
    .number()
    .typeError("Shipping Charge must be a number")
    .min(0, "Shipping Charge cannot be negative")
    .required("Shipping Charge is required"),

  grandTotal: yup
    .number()
    .typeError("Grand Total must be a number")
    .min(0, "Grand Total cannot be negative")
    .required("Grand Total is required"),

  paidAmount: yup
    .number()
    .typeError("Paid Amount must be a number")
    .min(0, "Paid Amount cannot be negative")
    .required("Paid Amount is required"),

  balanceDue: yup
    .number()
    .typeError("Balance Due must be a number")
    .min(0, "Balance Due cannot be negative")
    .required("Balance Due is required"),

  paymentMethod: yup.string().required("Payment Method is required"),
  transactionId: yup.string().required("Transaction ID is required"),
  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
});




export const ledgerGroupSchema = yup.object({
  groupName: yup
    .string()
    .required("Ledger Group Name is required")
    .min(2, "Ledger Group Name must be at least 2 characters"),

  status: yup
    .string()
    .required("Status is required"),

  notes: yup
    .string()
    .required("Notes is required")
    .min(5, "Notes must be at least 5 characters"),
});



export const ledgerSchema = yup.object({
  ledgerName: yup
    .string()
    .required("Ledger Name is required")
    .min(2, "Ledger Name must be at least 2 characters"),

  ledgerGroup: yup
    .string()
    .required("Ledger Group is required"),

  openingBalance: yup
    .number()
    .typeError("Opening Balance must be a number")
    .min(0, "Opening Balance cannot be negative")
    .required("Opening Balance is required"),

  balanceType: yup
    .string()
    .required("Balance Type is required"),

  currentBalance: yup
    .number()
    .typeError("Current Balance must be a number")
    .min(0, "Current Balance cannot be negative")
    .required("Current Balance is required"),

  status: yup
    .string()
    .required("Status is required"),

  notes: yup
    .string()
    .required("Notes is required")
    .min(5, "Notes must be at least 5 characters"),
});

    

export const orderSchema = yup.object({
  orderNo: yup.string().required("Order No is required"),
  customerName: yup.string().required("Customer Name is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  salesPerson: yup.string().required("Sales Person is required"),
  orderSource: yup.string().required("Order Source is required"),
  orderDate: yup.string().required("Order Date is required"),

  productType: yup.string().required("Product Type is required"),
  category: yup.string().required("Category is required"),
  brand: yup.string().required("Brand is required"),
  brandGroup: yup.string().required("Brand Group is required"),
  material: yup.string().required("Material is required"),
  rimShape: yup.string().required("Rim Shape is required"),
  productName: yup.string().required("Product Name is required"),
  productSku: yup.string().required("Product SKU is required"),
  productVariant: yup.string().required("Product Variant is required"),

  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .positive("Quantity must be greater than 0")
    .required("Quantity is required"),

  productPrice: yup
    .number()
    .typeError("Product Price must be a number")
    .positive("Product Price must be greater than 0")
    .required("Product Price is required"),

  subtotal: yup
    .number()
    .typeError("Subtotal must be a number")
    .min(0, "Subtotal cannot be negative")
    .required("Subtotal is required"),

  discount: yup
    .number()
    .typeError("Discount must be a number")
    .min(0, "Discount cannot be negative")
    .required("Discount is required"),

  tax: yup
    .number()
    .typeError("Tax must be a number")
    .min(0, "Tax cannot be negative")
    .required("Tax is required"),

  shippingCharge: yup
    .number()
    .typeError("Shipping Charge must be a number")
    .min(0, "Shipping Charge cannot be negative")
    .required("Shipping Charge is required"),

  totalAmount: yup
    .number()
    .typeError("Total Amount must be a number")
    .min(0, "Total Amount cannot be negative")
    .required("Total Amount is required"),

  paymentStatus: yup.string().required("Payment Status is required"),
  paymentMethod: yup.string().required("Payment Method is required"),
  transactionId: yup.string().required("Transaction ID is required"),

  paidAmount: yup
    .number()
    .typeError("Paid Amount must be a number")
    .min(0, "Paid Amount cannot be negative")
    .required("Paid Amount is required"),

  paymentDue: yup
    .number()
    .typeError("Payment Due must be a number")
    .min(0, "Payment Due cannot be negative")
    .required("Payment Due is required"),

  status: yup.string().required("Status is required"),
  deliveryStatus: yup.string().required("Delivery Status is required"),

  shippingPartner: yup.string().required("Shipping Partner is required"),
  trackingNo: yup.string().required("Tracking No is required"),
  estimatedDeliveryDate: yup
    .string()
    .required("Estimated Delivery Date is required"),
  shippingAddress: yup.string().required("Shipping Address is required"),
  billingAddress: yup.string().required("Billing Address is required"),
  notes: yup.string().required("Notes is required"),
});


export const expenseSchema = yup.object({
  expenseName: yup.string().required("Expense Name is required"),

  ledger: yup.string().required("Ledger is required"),

  amount: yup
    .number()
    .typeError("Amount must be a number")
    .positive("Amount must be greater than 0")
    .required("Amount is required"),

  expenseDate: yup.string().required("Expense Date is required"),

  paymentMethod: yup.string().required("Payment Method is required"),

  status: yup.string().required("Status is required"),

  notes: yup.string().required("Notes is required"),
});
    
    const validationSchema = yup.object({
  grnId: yup.string().required("GRN ID is required"),
  vendorName: yup.string().required("Vendor name is required"),
  mobileNumber: yup.string().required("Mobile number is required"),
  address: yup.string().required("Address is required"),
  gstNumber: yup.string().required("GST number is required"),

  documentNo: yup.string().required("Document no is required"),
  documentDate: yup.string().required("Document date is required"),
  billingMethod: yup.string().required("Billing method is required"),
  againstPurchaseOrder: yup.string().required("Purchase order option is required"),
  purchaseOrderNo: yup.string().when("againstPurchaseOrder", {
    is: "Yes",
    then: (schema) => schema.required("Purchase order no is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  productType: yup.string().required("Product type is required"),
  entryType: yup.string().required("Entry type is required"),
  barcode: yup.string().required("Barcode is required"),

  status: yup.string().required("Status is required"),
  remarks: yup.string().required("Remarks are required"),
  notes: yup.string().required("Notes are required"),
  createdOn: yup.string().required("Created on is required"),
  updatedDate: yup.string().required("Updated date is required"),
  createdBy: yup.string().required("Created by is required"),

  grnItems: yup.array().of(
    yup.object({
      barcode: yup.string().required("Barcode is required"),
      productName: yup.string().required("Product name is required"),
      productSku: yup.string().required("SKU is required"),
      category: yup.string().required("Category is required"),
      brand: yup.string().required("Brand is required"),
      modelNo: yup.string().required("Model no is required"),
      size: yup.string().required("Size is required"),
      so: yup.string().required("S/O is required"),
      mrp: yup.number().typeError("MRP must be number").required("MRP is required"),
      buyingPrice: yup.number().typeError("Buying price must be number").required("Buying price is required"),
      grnQty: yup.number().typeError("GRN qty must be number").required("GRN qty is required"),
      receivedQty: yup.number().typeError("Received qty must be number").required("Received qty is required"),
      acceptedQty: yup.number().typeError("Accepted qty must be number").required("Accepted qty is required"),
      rejectedQty: yup.number().typeError("Rejected qty must be number").required("Rejected qty is required"),
      batchNo: yup.string().required("Batch no is required"),
      manufactureDate: yup.string().required("Manufacture date is required"),
      expiryDate: yup.string().required("Expiry date is required"),
      polarised: yup.string().required("Polarised is required"),
      photochromatic: yup.string().required("Photochromatic is required"),
      clipNo: yup.string().required("Clip no is required"),
      taxPercentage: yup.number().typeError("Tax must be number").required("Tax is required"),
      discount: yup.number().typeError("Discount must be number").required("Discount is required"),
    })
  ),
});




export const materialSchema = yup.object({
  materialId: yup.string().required("Material ID is required"),
  materialCode: yup.string().required("Material Code is required"),
  materialName: yup.string().required("Material Name is required"),
  applicableFor: yup.string().required("Applicable For is required"),
  categoryName: yup.string().required("Category Name is required"),
  brandGroup: yup.string().required("Brand Group is required"),
  linkedBrands: yup.string().required("Linked Brands is required"),
  status: yup.string().required("Status is required"),

  purchasePrice: yup
    .number()
    .typeError("Purchase Price must be a number")
    .positive("Purchase Price must be greater than 0")
    .required("Purchase Price is required"),

  sellingPrice: yup
    .number()
    .typeError("Selling Price must be a number")
    .positive("Selling Price must be greater than 0")
    .required("Selling Price is required"),

  tax: yup
    .number()
    .typeError("Tax must be a number")
    .min(0, "Tax cannot be negative")
    .required("Tax is required"),

  hsnCode: yup.string().required("HSN Code is required"),

  stockQuantity: yup
    .number()
    .typeError("Stock Quantity must be a number")
    .min(0, "Stock Quantity cannot be negative")
    .required("Stock Quantity is required"),

  minimumStockLevel: yup
    .number()
    .typeError("Minimum Stock Level must be a number")
    .min(0, "Minimum Stock Level cannot be negative")
    .required("Minimum Stock Level is required"),

  warehouseLocation: yup.string().required("Warehouse Location is required"),
  supplierName: yup.string().required("Supplier Name is required"),
  description: yup.string().required("Description is required"),
  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
  lastModifiedBy: yup.string().required("Last Modified By is required"),
});





export const rimShapeSchema = yup.object({
  rimShapeId: yup.string().required("Rim Shape ID is required"),
  rimShapeCode: yup.string().required("Rim Shape Code is required"),
  shapeName: yup.string().required("Shape Name is required"),
  shapeCategory: yup.string().required("Shape Category is required"),
  applicableFor: yup.string().required("Applicable For is required"),
  categoryName: yup.string().required("Category Name is required"),
  brandGroup: yup.string().required("Brand Group is required"),
  linkedBrands: yup.string().required("Linked Brands is required"),
  materialUsed: yup.string().required("Material Used is required"),
  totalProducts: yup
    .number()
    .typeError("Total Products must be a number")
    .min(0, "Total Products cannot be negative")
    .required("Total Products is required"),
  status: yup.string().required("Status is required"),
  description: yup.string().required("Description is required"),
  notes: yup.string().required("Notes is required"),
  createdOn: yup.string().required("Created On is required"),
  updatedDate: yup.string().required("Updated Date is required"),
  createdBy: yup.string().required("Created By is required"),
});

export const GRNSchema = yup.object({
  grnId: yup.string().required("GRN ID is required"),
  vendorName: yup.string().required("Vendor name is required"),
  mobileNumber: yup.string().required("Mobile number is required"),
  address: yup.string().required("Address is required"),
  gstNumber: yup.string().required("GST number is required"),

  documentNo: yup.string().required("Document no is required"),
  documentDate: yup.string().required("Document date is required"),
  billingMethod: yup.string().required("Billing method is required"),
  againstPurchaseOrder: yup
    .string()
    .required("Purchase order option is required"),
  purchaseOrderNo: yup.string().when("againstPurchaseOrder", {
    is: "Yes",
    then: (schema) => schema.required("Purchase order no is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  productType: yup.string().required("Product type is required"),
  entryType: yup.string().required("Entry type is required"),
  barcode: yup.string().required("Barcode is required"),

  status: yup.string().required("Status is required"),
  remarks: yup.string().required("Remarks are required"),
  notes: yup.string().required("Notes are required"),
  createdOn: yup.string().required("Created on is required"),
  updatedDate: yup.string().required("Updated date is required"),
  createdBy: yup.string().required("Created by is required"),

  grnItems: yup
    .array()
    .of(
      yup.object({
        barcode: yup.string().required("Barcode is required"),
        productName: yup.string().required("Product name is required"),
        productSku: yup.string().required("SKU is required"),
        category: yup.string().required("Category is required"),
        brand: yup.string().required("Brand is required"),
        modelNo: yup.string().required("Model no is required"),
        size: yup.string().required("Size is required"),
        so: yup.string().required("S/O is required"),

        mrp: yup
          .number()
          .typeError("MRP must be number")
          .required("MRP is required"),
        buyingPrice: yup
          .number()
          .typeError("Buying price must be number")
          .required("Buying price is required"),
        grnQty: yup
          .number()
          .typeError("GRN qty must be number")
          .required("GRN qty is required"),
        receivedQty: yup
          .number()
          .typeError("Received qty must be number")
          .required("Received qty is required"),
        acceptedQty: yup
          .number()
          .typeError("Accepted qty must be number")
          .required("Accepted qty is required"),
        rejectedQty: yup
          .number()
          .typeError("Rejected qty must be number")
          .required("Rejected qty is required"),

        batchNo: yup.string().required("Batch no is required"),
        manufactureDate: yup.string().required("Manufacture date is required"),
        expiryDate: yup.string().required("Expiry date is required"),

        polarised: yup.string().required("Polarised is required"),
        photochromatic: yup.string().required("Photochromatic is required"),
        clipNo: yup.string().required("Clip no is required"),

        taxPercentage: yup
          .number()
          .typeError("Tax must be number")
          .required("Tax is required"),
        discount: yup
          .number()
          .typeError("Discount must be number")
          .required("Discount is required"),
      })
    )
    .min(1, "At least one GRN item is required"),
});
