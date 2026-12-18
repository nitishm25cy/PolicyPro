const POLICY_TYPES = ["Life Insurance","Health Insurance","Auto Insurance","Home Insurance","Travel Insurance","Business Insurance"];
const SEED_POLICIES = [
{id:1,number:"POL-2026-001",type:"Life Insurance",name:"John Smith",email:"john.smith@example.com",phone:"+91 98765 43210",customerId:"CUS-1001",address:"Coimbatore, Tamil Nadu",coverage:5000000,premium:18500,start:"2026-01-01",end:"2027-01-01",status:"Active",frequency:"Annual",term:"1 year",terms:"Standard life protection plan."},
{id:2,number:"POL-2026-002",type:"Health Insurance",name:"Sarah Johnson",email:"sarah.j@example.com",phone:"+91 98765 12340",customerId:"CUS-1002",address:"Chennai, Tamil Nadu",coverage:1000000,premium:12500,start:"2026-03-15",end:"2027-03-15",status:"Active",frequency:"Annual",term:"1 year",terms:"Family floater health cover."},
{id:3,number:"POL-2026-003",type:"Auto Insurance",name:"Arun Kumar",email:"arun.k@example.com",phone:"+91 99887 76655",customerId:"CUS-1003",address:"Salem, Tamil Nadu",coverage:850000,premium:8200,start:"2026-06-01",end:"2027-01-08",status:"Active",frequency:"Annual",term:"1 year",terms:"Comprehensive vehicle protection."},
{id:4,number:"POL-2026-004",type:"Home Insurance",name:"Meera Iyer",email:"meera.iyer@example.com",phone:"+91 98400 11223",customerId:"CUS-1004",address:"Bengaluru, Karnataka",coverage:6500000,premium:9600,start:"2026-02-10",end:"2027-02-10",status:"Pending",frequency:"Annual",term:"1 year",terms:"Residential property protection."},
{id:5,number:"POL-2026-005",type:"Travel Insurance",name:"David Raj",email:"david.raj@example.com",phone:"+91 97900 22334",customerId:"CUS-1005",address:"Madurai, Tamil Nadu",coverage:500000,premium:2400,start:"2026-11-20",end:"2026-12-28",status:"Active",frequency:"Annual",term:"38 days",terms:"Single trip travel cover."},
{id:6,number:"POL-2026-006",type:"Business Insurance",name:"Kavya Enterprises",email:"admin@kavya.example",phone:"+91 94444 55667",customerId:"CUS-1006",address:"Tiruppur, Tamil Nadu",coverage:8500000,premium:32500,start:"2026-04-01",end:"2027-04-01",status:"Active",frequency:"Annual",term:"1 year",terms:"Small business package protection."},
{id:7,number:"POL-2025-014",type:"Health Insurance",name:"Nithin Raj",email:"nithin.r@example.com",phone:"+91 90000 11223",customerId:"CUS-1007",address:"Erode, Tamil Nadu",coverage:750000,premium:8900,start:"2025-10-01",end:"2026-10-01",status:"Expired",frequency:"Annual",term:"1 year",terms:"Expired sample policy."}
];
const SEED_PAYMENTS = [
{id:"PAY-001",policyId:1,amount:18500,due:"2026-01-01",paid:"2026-01-02",method:"Bank transfer",status:"Paid"},
{id:"PAY-002",policyId:2,amount:12500,due:"2026-03-15",paid:"2026-03-14",method:"UPI",status:"Paid"},
{id:"PAY-003",policyId:3,amount:8200,due:"2026-06-01",paid:"",method:"",status:"Pending"},
{id:"PAY-004",policyId:4,amount:9600,due:"2026-02-10",paid:"",method:"",status:"Overdue"},
{id:"PAY-005",policyId:5,amount:2400,due:"2026-11-20",paid:"2026-11-19",method:"Card",status:"Paid"},
{id:"PAY-006",policyId:6,amount:32500,due:"2026-04-01",paid:"2026-04-01",method:"Bank transfer",status:"Paid"}
];
const SEED_ENDORSEMENTS = [{id:"END-001",policyId:2,type:"Coverage update",description:"Added dependent to family floater cover.",date:"2026-08-12",status:"Approved"},{id:"END-002",policyId:3,type:"Address change",description:"Updated policyholder correspondence address.",date:"2026-09-05",status:"Pending"}];
const SEED_CANCELLATIONS = [];