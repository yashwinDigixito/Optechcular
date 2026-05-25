import * as yup from "yup";



export const frameValidation = yup.object({
  // Basic Info
  brand: yup.string().required("Brand is required"),
  modelNo: yup.string().required("Model number is required"),
  manufacturer: yup.string().required("Manufacturer/Supplier is required"),
  gender: yup.string().required("Target demographic is required"),

  // Rim
  rimType: yup.string().required("Rim type is required"),
  rimShape: yup.string().required("Rim shape is required"),
  lensWidth: yup
    .number()
    .typeError("Lens width must be a number")
    .positive("Must be greater than 0")
    .required("Lens width is required"),
  lensHeight: yup
    .number()
    .typeError("Lens height must be a number")
    .positive("Must be greater than 0")
    .required("Lens height is required"),
  bridgeWidth: yup
    .number()
    .typeError("Bridge width must be a number")
    .positive("Must be greater than 0")
    .required("Bridge width is required"),

  // Product Specs
  templeMaterial: yup.string().required("Temple material is required"),
  category: yup.string().required("Category is required"),
  material: yup.string().required("Frame material is required"),
  weight: yup
    .number()
    .typeError("Weight must be a number")
    .positive("Must be greater than 0")
    .required("Frame weight is required"),
  shelfLocation: yup.string().required("Shelf/Aisle location is required"),

  // Tax & Financials
  hsn: yup.string().required("HSN code is required"),
  tax: yup
    .number()
    .typeError("Tax must be a number")
    .required("Tax is required"),
  costPrice: yup
    .number()
    .typeError("Cost price must be a number")
    .positive("Must be greater than 0")
    .required("Purchase cost is required"),
  minStockLevel: yup
    .number()
    .typeError("Minimum stock must be a number")
    .integer("Must be a whole number")
    .positive("Must be greater than 0")
    .required("Safety threshold is required"),

  // Variations (basic validation)
  variations: yup.array().of(
    yup.object({
      colorCode: yup.string().required("Required"),
      size: yup.string().required("Required"),
      dbl: yup.string().required("Required"),
      sku: yup.string().required("Required"),
      price: yup
        .number()
        .typeError("Must be number")
        .required("Required"),
      templeLength: yup.string().required("Required"),
      launchSeason: yup.string().required("Required"),
      lensColor: yup.string().required("Required"),
      frameFrontColor: yup.string().required("Required"),
      templeColor: yup.string().required("Required"),
      barcode: yup.string().required("Required"),
      images: yup.array(), // Tracks array structure for variation image collections
    })
  ),

  // Images
  images: yup
    .array()
    .min(1, "At least one image is required"),
});

export const contactLensValidation = yup.object({
  productName: yup.string().required("Product Name is required"),
  productCode: yup.string().required("Product Code is required"),
  brand: yup.string().required("Brand is required"),
  powerType: yup.string().required("Power Type is required"),
  modality: yup.string().required("Modality is required"),
  baseCurve: yup
    .number()
    .typeError("Base Curve must be a decimal number")
    .positive("Must be greater than 0")
    .required("Base Curve is required"),
  diameter: yup
    .number()
    .typeError("Diameter must be a decimal number")
    .positive("Must be greater than 0")
    .required("Diameter is required"),
  material: yup.string().required("Material name is required"),
  productType: yup.string().required("Product Type (Rx/Stock) is required"),
  hsn: yup.string().required("HSN Code is required"),
  tax: yup
    .number()
    .typeError("Tax must be a valid number")
    .min(0, "Tax cannot be negative")
    .required("Tax rate is required"),
  mrp: yup
    .number()
    .typeError("MRP must be a valid price number")
    .positive("Must be greater than 0")
    .required("MRP is required"),
  variants: yup.array().of(
    yup.object({
      sku: yup.string().required("SKU is required"),
      barcode: yup.string().required("Barcode is required"),
      sphericalPower: yup.string().required("Spherical power (SPH) is required"),
      cylindricalPower: yup.string(),
      axis: yup.string(),
      additional: yup.string(),
      color: yup.string().required("Color/Tint is required"),
    })
  ),
});



export const CustomerSchema = yup.object({
  customerId: yup.string().required("Customer ID is required"),
  customerName: yup.string().required("Customer name is required"),
  fullName: yup.string().required("Full name is required"),
  customerType: yup.string().required("Customer type is required"),
  status: yup.string().required("Status is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  addressLine1: yup.string().required("Address line 1 is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  country: yup.string().required("Country is required"),
  postalCode: yup.string().required("Postal code is required"),
});



export const brandGroupSchema = yup.object({
  groupName: yup.string().required("Group name is required"),
  groupType: yup.string().required("Group type is required"),
  parentCategory: yup.string().required("Parent category is required"),
  priorityLevel: yup.string().required("Priority level is required"),
  managerName: yup.string().required("Manager name is required"),
  managerEmail: yup
    .string()
    .email("Enter valid email")
    .required("Manager email is required"),
  managerPhone: yup.string().required("Manager phone is required"),
  status: yup.string().required("Status is required"),
});



export const brandSchema = yup.object({
  brandName: yup.string().required("Brand name is required"),
  brandGroup: yup.string().required("Brand group is required"),
  category: yup.string().required("Category is required"),
  status: yup.string().required("Status is required"),
  contactPerson: yup.string().required("Contact person is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
});

export const categorySchema = yup.object({
  categoryName: yup.string().required("Category name is required"),
  categoryCode: yup.string().required("Category code is required"),
  categoryType: yup.string().required("Category type is required"),
  parentCategory: yup.string().required("Parent category is required"),
  priorityLevel: yup.string().required("Priority level is required"),
  warehouseLocation: yup.string().required("Warehouse location is required"),
  status: yup.string().required("Status is required"),
});


export const materialSchema = yup.object({
  materialName: yup.string().required("Material name is required"),
  materialCode: yup.string().required("Material code is required"),
  applicableFor: yup.string().required("Applicable for is required"),
  categoryName: yup.string().required("Category name is required"),
  brandGroup: yup.string().required("Brand group is required"),
  supplierName: yup.string().required("Supplier name is required"),
  warehouseLocation: yup.string().required("Warehouse location is required"),
  status: yup.string().required("Status is required"),
});

export const rimShapeSchema =
  yup.object({
    shapeName:
      yup
        .string()
        .required(
          "Shape name is required"
        ),

    rimShapeCode:
      yup
        .string()
        .required(
          "Rim shape code is required"
        ),

    shapeCategory:
      yup
        .string()
        .required(
          "Shape category is required"
        ),

    applicableFor:
      yup
        .string()
        .required(
          "Applicable for is required"
        ),

    categoryName:
      yup
        .string()
        .required(
          "Category name is required"
        ),

    brandGroup:
      yup
        .string()
        .required(
          "Brand group is required"
        ),

    status:
      yup
        .string()
        .required(
          "Status is required"
        ),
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
    roleName: yup.string().required("Role name is required"),
    status: yup.string().required("Status is required"),
    permissions: yup.array().min(1, "Select at least one permission"),
  });

  export const salePersonSchema = yup.object({
    targetId: yup.string().required("Target ID is required"),
    salesPersonId: yup.string().required("Sales person ID is required"),
    salesPersonName: yup.string().required("Sales person name is required"),
    targetAmount: yup.number().min(0).required("Target amount is required"),
    achievedAmount: yup.number().min(0).required("Achieved amount is required"),
    dueDate: yup.string().required("Due date is required"),
    month: yup.string().required("Month is required"),
    status: yup.string().required("Status is required"),
  });


  export const storeSchema = yup.object({
    storeName: yup.string().required("Store name is required"),
    storeCode: yup.string().required("Store code is required"),
    location: yup.string().required("Location is required"),
    phone: yup.string().required("Phone is required"),
    email: yup.string().email("Enter valid email").required("Email is required"),
    manager: yup.string().required("Manager is required"),
    status: yup.string().required("Status is required"),
    storeType: yup.string().required("Store type is required"),
    gstin: yup.string().required("GSTIN is required"),
    monthlyTarget: yup.number().min(0).required("Monthly target is required"),
    monthlyRevenue: yup.number().min(0).required("Monthly revenue is required"),
    totalStaff: yup.number().min(0).required("Total staff is required"),
    totalSKUs: yup.number().min(0).required("Total SKUs is required"),
    inventoryValue: yup.number().min(0).required("Inventory value is required"),
    operatingHours: yup.string().required("Operating hours are required"),
    capacityLimit: yup.number().min(0).required("Capacity limit is required"),
  });


  export const userSchema = yup.object({
    id: yup.string().required("ID is required"),
    userId: yup.string().required("User ID is required"),
    fullName: yup.string().required("Full name is required"),
    username: yup.string().required("Username is required"),
    email: yup.string().email("Enter valid email").required("Email is required"),
    phone: yup.string().required("Phone is required"),
    role: yup.string().required("Role is required"),
    department: yup.string().required("Department is required"),
    status: yup.string().required("Status is required"),
    password: yup.string().required("Password is required"),
    accessLevel: yup.string().required("Access level is required"),
  });


  export const inventorySchema =
    yup.object({
      productName:
        yup
          .string()
          .required(
            "Product name is required"
          ),
  
      sku:
        yup
          .string()
          .required(
            "SKU is required"
          ),
  
      category:
        yup
          .string()
          .required(
            "Category is required"
          ),
  
      brand:
        yup
          .string()
          .required(
            "Brand is required"
          ),
  
      brandGroup:
        yup
          .string()
          .required(
            "Brand group is required"
          ),
  
      material:
        yup
          .string()
          .required(
            "Material is required"
          ),
  
      rimShape:
        yup
          .string()
          .required(
            "Rim shape is required"
          ),
  
      branch:
        yup
          .string()
          .required(
            "Branch is required"
          ),
  
      status:
        yup
          .string()
          .required(
            "Status is required"
          ),
    });
  


    export const invoiceSchema = yup.object({
      invoiceNo: yup.string().required("Invoice number is required"),
      orderNo: yup.string().required("Order number is required"),
      customerName: yup.string().required("Customer name is required"),
      email: yup.string().email("Enter valid email").required("Email is required"),
      phone: yup.string().required("Phone is required"),
      productName: yup.string().required("Product name is required"),
      category: yup.string().required("Category is required"),
      brand: yup.string().required("Brand is required"),
      material: yup.string().required("Material is required"),
      quantity: yup.number().min(1).required("Quantity is required"),
      unitPrice: yup.number().min(0).required("Unit price is required"),
      invoiceStatus: yup.string().required("Invoice status is required"),
      paymentStatus: yup.string().required("Payment status is required"),
    });


    export const ledgerGroupSchema = yup.object({
      groupName: yup.string().required("Ledger group name is required"),
      status: yup.string().required("Status is required"),
    });


    export const ledgerSchema = yup.object({
      ledgerName: yup.string().required("Ledger name is required"),
      ledgerGroup: yup.string().required("Ledger group is required"),
      openingBalance: yup.number().min(0, "Opening balance cannot be negative"),
      balanceType: yup.string().required("Balance type is required"),
      currentBalance: yup.number().min(0, "Current balance cannot be negative"),
      status: yup.string().required("Status is required"),
    });

    export const orderSchema = yup.object({
      orderNo: yup.string().required("Order no is required"),
      customerName: yup.string().required("Customer name is required"),
      email: yup.string().email("Enter valid email").required("Email is required"),
      phone: yup.string().required("Phone is required"),
    
      productType: yup.string().required("Product type is required"),
      category: yup.string().required("Category is required"),
      brand: yup.string().required("Brand is required"),
      brandGroup: yup.string().required("Brand group is required"),
      material: yup.string().required("Material is required"),
      rimShape: yup.string().required("Rim shape is required"),
    
      productName: yup.string().required("Product name is required"),
      productSku: yup.string().required("Product SKU is required"),
      quantity: yup.number().min(1).required("Quantity is required"),
      productPrice: yup.number().min(0).required("Product price is required"),
    
      status: yup.string().required("Status is required"),
      paymentStatus: yup.string().required("Payment status is required"),
      deliveryStatus: yup.string().required("Delivery status is required"),
    });


    export const expenseSchema = yup.object({
      expenseName: yup.string().required("Expense name is required"),
      ledger: yup.string().required("Ledger is required"),
      amount: yup.number()
        .typeError("Amount must be a number")
        .min(1, "Amount must be greater than 0")
        .required("Amount is required"),
      expenseDate: yup.string().required("Expense date is required"),
      paymentMethod: yup.string().required("Payment method is required"),
      status: yup.string().required("Status is required"),
      notes: yup.string().max(500, "Notes cannot exceed 500 characters"),
    });
    
    