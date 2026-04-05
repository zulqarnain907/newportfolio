import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Cloud,
  Server,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#FF9900"; // AWS Orange
// const ACCENT_DARK = "#EC7211";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "AWS Tutorial",
    items: [
      "AWS HOME",
      "AWS Introduction",
      "AWS Cloud Computing",
      "AWS Global Infrastructure",
      "AWS Management Console",
      "AWS Pricing",
      "AWS Security",
      "AWS Compliance",
      "AWS Free Tier",
    ],
  },
  {
    title: "Core Services",
    items: [
      "EC2 - Virtual Servers",
      "S3 - Cloud Storage",
      "RDS - Databases",
      "Lambda - Serverless",
      "VPC - Networking",
      "IAM - Security",
      "Route 53 - DNS",
      "CloudFront - CDN",
    ],
  },
  {
    title: "Compute Services",
    items: [
      "EC2 Basics",
      "EC2 Instance Types",
      "EC2 Pricing Models",
      "Lambda Functions",
      "ECS Containers",
      "EKS Kubernetes",
      "Elastic Beanstalk",
    ],
  },
  {
    title: "Storage Services",
    items: [
      "S3 Buckets",
      "S3 Storage Classes",
      "EBS Volumes",
      "EFS File Storage",
      "Glacier Archive",
      "Storage Gateway",
    ],
  },
  {
    title: "Database Services",
    items: [
      "RDS Overview",
      "DynamoDB NoSQL",
      "Aurora Database",
      "Redshift Analytics",
      "ElastiCache",
      "DocumentDB",
    ],
  },
  {
    title: "References",
    items: [
      "AWS CLI",
      "AWS SDKs",
      "CloudFormation",
      "AWS CDK",
      "Certification Paths",
      "AWS Quiz",
      "AWS Exercises",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeS3Upload = `// AWS SDK v3 - Upload file to S3
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readFileSync } from "fs";

const s3Client = new S3Client({ region: "us-east-1" });

async function uploadFile() {
  const fileContent = readFileSync("example.txt");
  
  const uploadParams = {
    Bucket: "my-bucket-name",
    Key: "uploads/example.txt",      // File name in S3
    Body: fileContent,
    ContentType: "text/plain",
  };
  
  try {
    const command = new PutObjectCommand(uploadParams);
    const result = await s3Client.send(command);
    console.log("File uploaded successfully!", result);
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}

uploadFile();`;

const codeS3Download = `// Download file from S3
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({ region: "us-east-1" });

async function downloadFile() {
  const params = {
    Bucket: "my-bucket-name",
    Key: "uploads/example.txt",
  };
  
  try {
    const command = new GetObjectCommand(params);
    const response = await s3Client.send(command);
    
    // Convert stream to string
    const str = await response.Body.transformToString();
    console.log("File content:", str);
  } catch (error) {
    console.error("Error downloading file:", error);
  }
}`;

const codeEC2Create = `// AWS SDK - Create EC2 Instance
import { EC2Client, RunInstancesCommand } from "@aws-sdk/client-ec2";

const ec2Client = new EC2Client({ region: "us-east-1" });

async function createEC2Instance() {
  const params = {
    ImageId: "ami-0c55b159cbfafe1f0",  // Amazon Linux 2 AMI
    InstanceType: "t2.micro",           // Free tier eligible
    MinCount: 1,
    MaxCount: 1,
    KeyName: "my-key-pair",
    SecurityGroupIds: ["sg-xxxxxxxxx"],
    SubnetId: "subnet-xxxxxxxxx",
    TagSpecifications: [
      {
        ResourceType: "instance",
        Tags: [{ Key: "Name", Value: "MyWebServer" }]
      }
    ]
  };
  
  try {
    const command = new RunInstancesCommand(params);
    const result = await ec2Client.send(command);
    console.log("Instance created:", result.Instances[0].InstanceId);
  } catch (error) {
    console.error("Error creating instance:", error);
  }
}`;

const codeLambda = `// AWS Lambda Function (Node.js)
export const handler = async (event, context) => {
  console.log("Event:", JSON.stringify(event, null, 2));
  
  try {
    // Process the event
    const name = event.name || "World";
    const response = {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: \`Hello, \${name}!\`,
        timestamp: new Date().toISOString(),
      }),
    };
    
    return response;
  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal Server Error" }),
    };
  }
};`;

const codeDynamoDB = `// AWS SDK - DynamoDB Operations
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, GetCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });
const docClient = DynamoDBDocumentClient.from(client);

// Insert item
async function putItem() {
  const command = new PutCommand({
    TableName: "Users",
    Item: {
      UserId: "user123",
      Name: "Alice Johnson",
      Email: "alice@example.com",
      Age: 28,
      CreatedAt: new Date().toISOString(),
    },
  });
  
  try {
    await docClient.send(command);
    console.log("Item inserted successfully");
  } catch (error) {
    console.error("Error:", error);
  }
}

// Get item
async function getItem() {
  const command = new GetCommand({
    TableName: "Users",
    Key: { UserId: "user123" },
  });
  
  try {
    const response = await docClient.send(command);
    console.log("Item:", response.Item);
  } catch (error) {
    console.error("Error:", error);
  }
}`;

const codeS3PresignedURL = `// Generate pre-signed URL for secure file upload
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({ region: "us-east-1" });

async function generateUploadURL() {
  const command = new PutObjectCommand({
    Bucket: "my-bucket-name",
    Key: \`uploads/\${Date.now()}-file.jpg\`,
    ContentType: "image/jpeg",
  });
  
  try {
    // URL expires in 15 minutes (900 seconds)
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 900 });
    console.log("Pre-signed URL:", signedUrl);
    return signedUrl;
  } catch (error) {
    console.error("Error generating URL:", error);
  }
}`;

const codeCloudFormation = `# AWS CloudFormation Template (YAML)
AWSTemplateFormatVersion: "2010-09-09"
Description: "Create an S3 bucket and EC2 instance"

Parameters:
  Environment:
    Type: String
    Default: dev
    AllowedValues:
      - dev
      - prod
    Description: Environment name

Resources:
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub "my-bucket-\${Environment}-\${AWS::AccountId}"
      VersioningConfiguration:
        Status: Enabled
      Tags:
        - Key: Environment
          Value: !Ref Environment

  MyEC2Instance:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: t2.micro
      ImageId: ami-0c55b159cbfafe1f0
      Tags:
        - Key: Name
          Value: !Sub "WebServer-\${Environment}"

Outputs:
  BucketName:
    Description: Name of the S3 bucket
    Value: !Ref MyS3Bucket
  InstanceId:
    Description: EC2 Instance ID
    Value: !Ref MyEC2Instance`;

const codeIAMPolicy = `// IAM Policy for S3 read-only access
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::my-bucket-name",
        "arn:aws:s3:::my-bucket-name/*"
      ]
    },
    {
      "Effect": "Deny",
      "Action": [
        "s3:DeleteObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::my-bucket-name/*"
    }
  ]
}`;

const codeCLICommands = `# AWS CLI Commands

# Configure AWS CLI
aws configure

# List all S3 buckets
aws s3 ls

# Upload file to S3
aws s3 cp file.txt s3://my-bucket/

# Download file from S3
aws s3 cp s3://my-bucket/file.txt .

# Sync local folder to S3
aws s3 sync ./local-folder s3://my-bucket/folder/

# List EC2 instances
aws ec2 describe-instances

# Start/Stop EC2 instance
aws ec2 start-instances --instance-ids i-1234567890abcdef0
aws ec2 stop-instances --instance-ids i-1234567890abcdef0

# Invoke Lambda function
aws lambda invoke --function-name my-function output.json

# Create DynamoDB table
aws dynamodb create-table \\
  --table-name Users \\
  --attribute-definitions AttributeName=UserId,AttributeType=S \\
  --key-schema AttributeName=UserId,KeyType=HASH \\
  --billing-mode PAY_PER_REQUEST`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ServiceCard({
  name,
  description,
  icon,
  category,
}: {
  name: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-center mb-3">
        <div className="mr-3 text-2xl">{icon}</div>
        <div>
          <h3 className="font-bold text-gray-900 text-sm">{name}</h3>
          <span className="text-xs text-gray-500">{category}</span>
        </div>
      </div>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const AWSIntroPage = () => {
  const [activeItem, setActiveItem] = useState("AWS Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="AWS Tutorial"
          icon={<Cloud className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#FF9900]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
         style={{ backgroundColor: ACCENT }}
          className="fixed bottom- top-14 right- lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>AWS</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                AWS HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Cloud Computing
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                AWS Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                The world's most comprehensive and broadly adopted cloud platform — powering millions of businesses globally!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    AWS (Amazon Web Services) is the world's leading cloud platform. Don't let its size intimidate you — this guide breaks down cloud computing concepts into simple, easy-to-understand pieces. Start with the free tier and learn at your own pace!
                  </p>
                </div>
              </div>

              {/* ── What is AWS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is AWS? ☁️</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Amazon Web Services (AWS)</strong> is a comprehensive cloud computing platform provided by Amazon. It offers over 200 fully-featured services from data centers globally.
                  </p>
                  <p>
                    Instead of buying and maintaining your own physical servers, you can rent computing power, storage, databases, and other services on-demand — paying only for what you use.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏢</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of AWS like electricity. Instead of building your own power plant (buying servers), you just plug into the grid and pay for what you consume. Need more power? It's instantly available. Don't need it? Turn it off and stop paying. That's the cloud!
                  </p>
                </div>
              </section>

              {/* ── Why AWS ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Choose AWS? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🌍", title: "Global Leader", desc: "33% market share — more than Microsoft and Google combined!", border: "border-blue-400" },
                    { emoji: "📊", title: "Massive Scale", desc: "Millions of active customers, including Netflix, Airbnb, and NASA.", border: "border-green-500" },
                    { emoji: "🔒", title: "Enterprise Security", desc: "Highest security certifications and compliance standards.", border: "border-yellow-400" },
                    { emoji: "💡", title: "Innovation Speed", desc: "Over 2,000 new features and services launched annually.", border: "border-red-400" },
                    { emoji: "💰", title: "Pay-as-you-go", desc: "No upfront costs — pay only for what you actually use.", border: "border-purple-400" },
                    { emoji: "🌐", title: "Global Reach", desc: "99 availability zones across 31 geographic regions worldwide.", border: "border-orange-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Core AWS Services ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Core AWS Services 🏗️</SectionHeading>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <ServiceCard
                    name="EC2"
                    description="Elastic Compute Cloud — virtual servers in the cloud"
                    icon="🖥️"
                    category="Compute"
                  />
                  <ServiceCard
                    name="S3"
                    description="Simple Storage Service — scalable object storage"
                    icon="📦"
                    category="Storage"
                  />
                  <ServiceCard
                    name="RDS"
                    description="Relational Database Service — managed databases"
                    icon="🗄️"
                    category="Database"
                  />
                  <ServiceCard
                    name="Lambda"
                    description="Serverless computing — run code without servers"
                    icon="⚡"
                    category="Compute"
                  />
                  <ServiceCard
                    name="VPC"
                    description="Virtual Private Cloud — isolated cloud networks"
                    icon="🔒"
                    category="Networking"
                  />
                  <ServiceCard
                    name="IAM"
                    description="Identity and Access Management — security controls"
                    icon="👤"
                    category="Security"
                  />
                  <ServiceCard
                    name="CloudFront"
                    description="Content Delivery Network — fast global content delivery"
                    icon="🌐"
                    category="Networking"
                  />
                  <ServiceCard
                    name="DynamoDB"
                    description="NoSQL database — fast, flexible, serverless"
                    icon="⚡"
                    category="Database"
                  />
                </div>

                <TipBox emoji="🎓" title="Start with the Big Three" color="blue">
                  Focus on learning these three services first: <strong>EC2</strong> (computing), <strong>S3</strong> (storage), and <strong>IAM</strong> (security). Once you master these, other AWS services become much easier to understand!
                </TipBox>
              </section>

              {/* ── Cloud Computing Models ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Computing Models 📊</SectionHeading>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { 
                      name: "IaaS", 
                      full: "Infrastructure as a Service",
                      desc: "Rent servers, storage, networking — full control",
                      example: "EC2, S3, VPC",
                      bg: "bg-blue-50"
                    },
                    { 
                      name: "PaaS", 
                      full: "Platform as a Service",
                      desc: "Managed platform for app deployment",
                      example: "Elastic Beanstalk, RDS",
                      bg: "bg-green-50"
                    },
                    { 
                      name: "SaaS", 
                      full: "Software as a Service",
                      desc: "Ready-to-use applications",
                      example: "WorkDocs, Amazon Chime",
                      bg: "bg-yellow-50"
                    },
                  ].map(({ name, full, desc, example, bg }) => (
                    <div key={name} className={`${bg} p-4 rounded-lg border-l-4 border-${name === "IaaS" ? "blue" : name === "PaaS" ? "green" : "yellow"}-400`}>
                      <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
                      <p className="text-xs text-gray-500 mb-1">{full}</p>
                      <p className="text-sm text-gray-700 mt-2">{desc}</p>
                      <p className="text-xs text-gray-500 mt-2">Example: {example}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🎯" title="Start with IaaS" color="green">
                  Most beginners start with IaaS (EC2, S3) because it gives you the most control and learning value. Once comfortable, explore PaaS and serverless options!
                </TipBox>
              </section>

              {/* ── AWS Global Infrastructure ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>AWS Global Infrastructure 🌍</SectionHeading>
                
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">🏢 Regions</h3>
                      <p className="text-sm text-gray-700">Geographic areas with multiple Availability Zones (31 regions worldwide)</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">⚡ Availability Zones</h3>
                      <p className="text-sm text-gray-700">Isolated data centers within a region (99 zones globally)</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">🌐 Edge Locations</h3>
                      <p className="text-sm text-gray-700">Content delivery points for CloudFront (400+ locations)</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-2">🔗 Local Zones</h3>
                      <p className="text-sm text-gray-700">Closer to end-users for low-latency applications</p>
                    </div>
                  </div>
                </div>

                <TipBox emoji="📍" title="Choose your region wisely" color="yellow">
                  Choose regions close to your users for lower latency. Also check service availability — not all services are available in every region!
                </TipBox>
              </section>

              {/* ── AWS Free Tier ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>AWS Free Tier — Start for Free! 🎁</SectionHeading>
                
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6 mb-6 border border-orange-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Always Free Services</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> Lambda: 1M requests/month</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> S3: 5GB storage</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> DynamoDB: 25GB storage</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> CloudFront: 1TB data transfer</li>
                      </ul>
                    </div>
                    <div>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> EC2: 750 hours/month (t2.micro)</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> RDS: 750 hours/month</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> CloudWatch: 10 metrics</li>
                        <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5" style={{ color: ACCENT }} /> SQS: 1M requests/month</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <TipBox emoji="⚠️" title="Watch your usage!" color="red">
                  The free tier expires after 12 months for some services. Always set up billing alerts to avoid unexpected charges — it's easy and free!
                </TipBox>
              </section>

              {/* ── AWS SDK Examples ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>AWS SDK — Code Examples 💻</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  AWS provides SDKs for multiple languages (JavaScript, Python, Java, C#, Go, and more). Here are examples using AWS SDK v3 for JavaScript:
                </p>

                <CodeBlock id="s3Upload" code={codeS3Upload} label="S3 Upload Example" {...cbp} />
                
                {/* <ExplainTable
                  rows={[
                    { keyword: "S3Client", meaning: "Client for interacting with S3 service" },
                    { keyword: "PutObjectCommand", meaning: "Command to upload an object to S3" },
                    { keyword: "Bucket", meaning: "S3 bucket name (must be globally unique)" },
                    { keyword: "Key", meaning: "File path/name within the bucket" },
                    { keyword: "Body", meaning: "File content to upload" },
                  ]}
                /> */}

                <CodeBlock id="s3Download" code={codeS3Download} label="S3 Download Example" {...cbp} />
                <CodeBlock id="ec2Create" code={codeEC2Create} label="EC2 Instance Creation" {...cbp} />
                <CodeBlock id="lambda" code={codeLambda} label="Lambda Function Example" {...cbp} />
                <CodeBlock id="dynamodb" code={codeDynamoDB} label="DynamoDB Operations" {...cbp} />
                <CodeBlock id="presignedUrl" code={codeS3PresignedURL} label="Generate Pre-signed URL" {...cbp} />

                <TipBox emoji="🔑" title="Never hardcode credentials!" color="red">
                  Use IAM roles for EC2/Lambda or AWS CLI configuration locally. Never put access keys in your code or commit them to GitHub!
                </TipBox>
              </section>

              {/* ── Infrastructure as Code ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Infrastructure as Code (IaC) 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Infrastructure as Code lets you define your cloud resources using templates. This makes your infrastructure repeatable, version-controlled, and automatable.
                </p>

                <CodeBlock id="cloudformation" code={codeCloudFormation} label="CloudFormation Template" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {[
                    { tool: "CloudFormation", desc: "AWS native IaC (JSON/YAML)", use: "Best for AWS-only deployments" },
                    { tool: "Terraform", desc: "Multi-cloud IaC (HCL)", use: "Best for multi-cloud or advanced features" },
                    { tool: "AWS CDK", desc: "IaC using programming languages", use: "Best for developers who prefer code over YAML" },
                  ].map(({ tool, desc, use }) => (
                    <div key={tool} className="bg-gray-50 p-3 rounded-lg border-l-4 border-purple-400">
                      <p className="font-bold text-gray-900 text-sm">{tool}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                      <p className="text-xs text-gray-500 mt-1">{use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Security & IAM ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Security & IAM — Shared Responsibility Model 🔒</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  AWS follows a shared responsibility model: AWS secures the cloud infrastructure, YOU secure what you put in the cloud.
                </p>

                <CodeBlock id="iamPolicy" code={codeIAMPolicy} label="IAM Policy Example" {...cbp} />

                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded my-6">
                  <p className="text-sm font-bold text-red-800 mb-2">⚠️ Security Best Practices:</p>
                  <ul className="text-xs text-red-700 space-y-1 list-disc list-inside">
                    <li>Enable Multi-Factor Authentication (MFA) on your root account</li>
                    <li>Use IAM roles instead of access keys when possible</li>
                    <li>Apply least-privilege principle — only grant necessary permissions</li>
                    <li>Regularly rotate access keys and review permissions</li>
                    <li>Enable CloudTrail for audit logging</li>
                  </ul>
                </div>
              </section>

              {/* ── AWS CLI ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>AWS CLI — Command Line Power 💻</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The AWS Command Line Interface lets you control AWS services from your terminal — perfect for automation and scripting.
                </p>

                <CodeBlock id="cliCommands" code={codeCLICommands} label="AWS CLI Commands" {...cbp} />

                <TipBox emoji="⚡" title="CLI is essential" color="blue">
                  Learning basic AWS CLI commands will make you much more productive. Start with <code className="bg-gray-200 px-1 rounded">aws configure</code>, <code className="bg-gray-200 px-1 rounded">aws s3 ls</code>, and <code className="bg-gray-200 px-1 rounded">aws ec2 describe-instances</code>!
                </TipBox>
              </section>

              {/* ── AWS Certification Paths ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>AWS Certification Paths 🎓</SectionHeading>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Foundational</h3>
                    <p className="text-sm text-gray-700"><strong>Cloud Practitioner</strong> — Perfect for beginners, covers basic cloud concepts</p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Associate Level</h3>
                    <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                      <li>Solutions Architect — Designing distributed systems</li>
                      <li>Developer — Building applications on AWS</li>
                      <li>SysOps Administrator — Operations and deployments</li>
                    </ul>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-900 mb-2">Professional Level</h3>
                    <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                      <li>Solutions Architect Professional — Complex enterprise solutions</li>
                      <li>DevOps Engineer Professional — CI/CD and automation</li>
                    </ul>
                  </div>
                </div>

                <TipBox emoji="🏆" title="Start with Cloud Practitioner" color="green">
                  The Cloud Practitioner certification is perfect for beginners and gives you a solid foundation before moving to associate-level certifications!
                </TipBox>
              </section>

              {/* ── Companies Using AWS ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Companies Using AWS 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  {[
                    { name: "Netflix", emoji: "📺" },
                    { name: "Airbnb", emoji: "🏠" },
                    { name: "Spotify", emoji: "🎵" },
                    { name: "NASA", emoji: "🚀" },
                    { name: "Lyft", emoji: "🚗" },
                    { name: "Slack", emoji: "💬" },
                    { name: "Pinterest", emoji: "📌" },
                    { name: "Twitch", emoji: "🎮" },
                  ].map(({ name, emoji }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <p className="text-xs font-semibold text-gray-700">{name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── AWS Cheatsheet ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Service", "Purpose", "Use Case"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["EC2", "Virtual Servers", "Host websites, run applications"],
                        ["S3", "Object Storage", "Store files, backups, static websites"],
                        ["Lambda", "Serverless Functions", "Run code without managing servers"],
                        ["RDS", "Managed Databases", "MySQL, PostgreSQL, SQL Server"],
                        ["DynamoDB", "NoSQL Database", "Fast, scalable key-value storage"],
                        ["VPC", "Virtual Network", "Isolated cloud network"],
                        ["IAM", "Access Control", "Manage users and permissions"],
                        ["CloudFront", "CDN", "Fast global content delivery"],
                        ["Route 53", "DNS Service", "Domain registration and routing"],
                        ["CloudFormation", "IaC", "Automate infrastructure deployment"],
                        ["CloudWatch", "Monitoring", "Logs, metrics, alarms"],
                        ["SNS", "Notifications", "Email, SMS, push notifications"],
                      ].map(([service, purpose, useCase]) => (
                        <tr key={service} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{service}</td>
                          <td className="px-3 sm:px-4 py-2 text-gray-700">{purpose}</td>
                          <td className="px-3 sm:px-4 py-2 text-gray-500 text-xs">{useCase}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#fff3e0", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "AWS launched in 2006 with just three services: S3, EC2, and SQS. Now it has over 200!",
                      "AWS generates over $80 billion in annual revenue — that's more than many countries' GDP!",
                      "Netflix uses AWS to stream billions of hours of content to 190+ countries.",
                      "AWS adds enough new server capacity every day to power Amazon.com when it was a $7B company!",
                      "The AWS cloud is so secure that even the CIA uses it for classified workloads.",
                      "AWS has more certifications and compliance standards than any other cloud provider.",
                      "On average, AWS launches dozens of new features every single week!",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  AWS HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Cloud Computing
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Server className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Create AWS Free Account
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Sign up for the AWS Free Tier and get hands-on experience with real cloud services — no credit card required for many services!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Free Tier
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      AWS Certification Prep
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your AWS certification with practice exams, study guides, and hands-on labs.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Certification Prep
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AWSIntroPage;