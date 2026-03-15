export interface Asset {
  id: string;
  name: string;
  type: 'Laptop' | 'Monitor' | 'Phone';
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  status: 'Available' | 'Assigned' | 'Repair';
  assignedTo?: string;
}

export interface Assignment {
  id: string;
  assetId: string;
  assetName: string;
  employeeName: string;
  employeeId: string;
  assignedDate: string;
  returnDate?: string;
  remarks?: string;
  status: 'Active' | 'Returned';
}

export const mockAssets: Asset[] = [
  {
    id: 'AST-001',
    name: 'MacBook Pro 16"',
    type: 'Laptop',
    brand: 'Apple',
    model: 'MacBook Pro M3',
    serialNumber: 'MBP2024001',
    purchaseDate: '2024-01-15',
    status: 'Assigned',
    assignedTo: 'John Smith'
  },
  {
    id: 'AST-002',
    name: 'Dell UltraSharp Monitor',
    type: 'Monitor',
    brand: 'Dell',
    model: 'U2723DE',
    serialNumber: 'DLL2024002',
    purchaseDate: '2024-01-20',
    status: 'Assigned',
    assignedTo: 'Sarah Johnson'
  },
  {
    id: 'AST-003',
    name: 'iPhone 15 Pro',
    type: 'Phone',
    brand: 'Apple',
    model: 'iPhone 15 Pro',
    serialNumber: 'IPH2024003',
    purchaseDate: '2024-02-01',
    status: 'Available'
  },
  {
    id: 'AST-004',
    name: 'ThinkPad X1 Carbon',
    type: 'Laptop',
    brand: 'Lenovo',
    model: 'X1 Carbon Gen 11',
    serialNumber: 'LNV2024004',
    purchaseDate: '2024-02-10',
    status: 'Assigned',
    assignedTo: 'Michael Chen'
  },
  {
    id: 'AST-005',
    name: 'LG UltraWide Monitor',
    type: 'Monitor',
    brand: 'LG',
    model: '34WN80C-B',
    serialNumber: 'LG2024005',
    purchaseDate: '2024-02-15',
    status: 'Available'
  },
  {
    id: 'AST-006',
    name: 'Samsung Galaxy S24',
    type: 'Phone',
    brand: 'Samsung',
    model: 'Galaxy S24',
    serialNumber: 'SAM2024006',
    purchaseDate: '2024-03-01',
    status: 'Repair'
  },
  {
    id: 'AST-007',
    name: 'MacBook Air 13"',
    type: 'Laptop',
    brand: 'Apple',
    model: 'MacBook Air M2',
    serialNumber: 'MBA2024007',
    purchaseDate: '2024-03-05',
    status: 'Available'
  },
  {
    id: 'AST-008',
    name: 'BenQ Designer Monitor',
    type: 'Monitor',
    brand: 'BenQ',
    model: 'PD3220U',
    serialNumber: 'BNQ2024008',
    purchaseDate: '2024-03-10',
    status: 'Assigned',
    assignedTo: 'Emily Davis'
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: 'ASGN-001',
    assetId: 'AST-001',
    assetName: 'MacBook Pro 16"',
    employeeName: 'John Smith',
    employeeId: 'EMP-101',
    assignedDate: '2024-01-20',
    remarks: 'For development work',
    status: 'Active'
  },
  {
    id: 'ASGN-002',
    assetId: 'AST-002',
    assetName: 'Dell UltraSharp Monitor',
    employeeName: 'Sarah Johnson',
    employeeId: 'EMP-102',
    assignedDate: '2024-01-25',
    remarks: 'Second monitor for design work',
    status: 'Active'
  },
  {
    id: 'ASGN-003',
    assetId: 'AST-004',
    assetName: 'ThinkPad X1 Carbon',
    employeeName: 'Michael Chen',
    employeeId: 'EMP-103',
    assignedDate: '2024-02-15',
    remarks: 'Primary work laptop',
    status: 'Active'
  },
  {
    id: 'ASGN-004',
    assetId: 'AST-008',
    assetName: 'BenQ Designer Monitor',
    employeeName: 'Emily Davis',
    employeeId: 'EMP-104',
    assignedDate: '2024-03-12',
    remarks: 'For creative team',
    status: 'Active'
  },
  {
    id: 'ASGN-005',
    assetId: 'AST-003',
    assetName: 'iPhone 15 Pro',
    employeeName: 'Robert Wilson',
    employeeId: 'EMP-105',
    assignedDate: '2024-02-05',
    returnDate: '2024-03-01',
    remarks: 'Temporary assignment',
    status: 'Returned'
  },
  {
    id: 'ASGN-006',
    assetId: 'AST-007',
    assetName: 'MacBook Air 13"',
    employeeName: 'Lisa Anderson',
    employeeId: 'EMP-106',
    assignedDate: '2023-12-01',
    returnDate: '2024-02-28',
    remarks: 'Returned after project completion',
    status: 'Returned'
  }
];
