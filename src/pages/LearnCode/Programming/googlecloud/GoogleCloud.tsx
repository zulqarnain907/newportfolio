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
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#4285F4"; // Google Cloud's signature blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Google Cloud Tutorial",
    items: [
      "GCP HOME",
      "GCP Introduction",
      "GCP Getting Started",
      "GCP Free Tier",
      "GCP Console Overview",
      "GCP Projects",
      "GCP IAM Overview",
      "GCP Billing Setup",
      "GCP Compute Engine",
      "GCP Cloud Run",
      "GCP Kubernetes Engine",
      "GCP App Engine",
      "GCP Cloud Functions",
      "GCP Cloud Storage",
      "GCP Cloud SQL",
      "GCP Firestore",
      "GCP Bigtable",
      "GCP BigQuery",
      "GCP Pub/Sub",
      "GCP Cloud Spanner",
      "GCP VPC Networks",
      "GCP Cloud Load Balancing",
      "GCP Cloud CDN",
      "GCP Cloud Armor",
      "GCP Cloud Monitoring",
      "GCP Cloud Logging",
      "GCP Cloud Build",
      "GCP Deployment Manager",
      "GCP Terraform Integration",
    ],
  },
  {
    title: "Compute Services",
    items: [
      "Compute Engine",
      "Google Kubernetes Engine",
      "App Engine",
      "Cloud Run",
      "Cloud Functions",
      "Batch Computing",
    ],
  },
  {
    title: "Storage & Databases",
    items: [
      "Cloud Storage",
      "Cloud SQL",
      "Cloud Spanner",
      "Firestore",
      "Bigtable",
      "Memorystore",
      "Filestore",
    ],
  },
  {
    title: "Data & Analytics",
    items: [
      "BigQuery",
      "Dataflow",
      "Dataproc",
      "Dataprep",
      "Pub/Sub",
      "Data Studio",
    ],
  },
  {
    title: "Networking",
    items: [
      "VPC Networks",
      "Cloud Load Balancing",
      "Cloud CDN",
      "Cloud NAT",
      "Cloud VPN",
      "Cloud Interconnect",
      "Cloud DNS",
    ],
  },
  {
    title: "DevOps & Security",
    items: [
      "Cloud Build",
      "Cloud Deployment Manager",
      "Cloud Monitoring",
      "Cloud Logging",
      "Cloud IAM",
      "Cloud KMS",
      "Security Command Center",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeGcloudCli = `# Install Google Cloud SDK
# macOS
brew install google-cloud-sdk

# Linux
curl https://sdk.cloud.google.com | bash
exec -l $SHELL
gcloud init

# Windows: Download from cloud.google.com/sdk/docs/install

# Basic gcloud commands
gcloud auth login                 # Authenticate with Google Cloud
gcloud config set project my-project-id
gcloud config list                # View current configuration

# Compute Engine
gcloud compute instances create my-vm \
    --zone=us-central1-a \
    --machine-type=e2-medium \
    --image-family=ubuntu-2004-lts \
    --image-project=ubuntu-os-cloud

gcloud compute instances list
gcloud compute ssh my-vm --zone=us-central1-a
gcloud compute instances stop my-vm
gcloud compute instances delete my-vm

# Cloud Storage
gsutil mb gs://my-bucket-name      # Create bucket
gsutil cp file.txt gs://my-bucket/  # Upload file
gsutil ls gs://my-bucket/          # List files
gsutil cat gs://my-bucket/file.txt # View file
gsutil rsync -r ./local-dir gs://my-bucket/  # Sync directory

# Kubernetes Engine
gcloud container clusters create my-cluster \
    --zone=us-central1-a \
    --num-nodes=3

gcloud container clusters get-credentials my-cluster
kubectl get nodes
kubectl create deployment nginx --image=nginx
kubectl expose deployment nginx --port=80 --type=LoadBalancer`;

const codeComputeEngine = `# Create a VM instance with startup script
gcloud compute instances create webserver \
    --zone=us-central1-a \
    --machine-type=e2-micro \
    --image-family=ubuntu-2004-lts \
    --image-project=ubuntu-os-cloud \
    --metadata startup-script='#!/bin/bash
      apt-get update
      apt-get install -y nginx
      systemctl start nginx
      systemctl enable nginx
      echo "<h1>Hello from Google Cloud!</h1>" > /var/www/html/index.html'

# Open firewall rule for HTTP
gcloud compute firewall-rules create allow-http \
    --allow tcp:80 \
    --source-ranges 0.0.0.0/0 \
    --target-tags http-server

# Add tag to VM
gcloud compute instances add-tags webserver \
    --tags=http-server \
    --zone=us-central1-a

# Get external IP
gcloud compute instances describe webserver \
    --zone=us-central1-a \
    --format='get(networkInterfaces[0].accessConfigs[0].natIP)'

# Create instance template (for managed instance groups)
gcloud compute instance-templates create my-template \
    --machine-type=e2-medium \
    --image-family=ubuntu-2004-lts \
    --image-project=ubuntu-os-cloud \
    --metadata-from-file startup-script=script.sh

# Create managed instance group
gcloud compute instance-groups managed create my-group \
    --zone=us-central1-a \
    --size=3 \
    --template=my-template

# Enable autoscaling
gcloud compute instance-groups managed set-autoscaling my-group \
    --zone=us-central1-a \
    --max-num-replicas=10 \
    --min-num-replicas=2 \
    --target-cpu-utilization=0.6`;

const codeCloudStorage = `# Create storage buckets
gsutil mb -l us-central1 gs://my-data-bucket
gsutil mb -l europe-west1 -c nearline gs://my-archive-bucket

# Set bucket permissions
gsutil iam ch user:alice@example.com:objectViewer gs://my-data-bucket
gsutil iam ch group:dev-team@example.com:objectCreator gs://my-data-bucket

# Upload files with metadata
gsutil cp -r ./images gs://my-data-bucket/
gsutil cp -z html,css,js index.html gs://my-data-bucket/

# Set lifecycle rules (delete old files)
gsutil lifecycle set lifecycle.json gs://my-data-bucket

# lifecycle.json content:
{
  "rule": [
    {
      "action": {"type": "Delete"},
      "condition": {"age": 30, "isLive": true}
    }
  ]
}

# Make objects publicly readable
gsutil iam ch allUsers:objectViewer gs://my-public-bucket

# Enable versioning
gsutil versioning set on gs://my-data-bucket

# Set CORS configuration
gsutil cors set cors.json gs://my-bucket

# cors.json content:
[
  {
    "origin": ["https://example.com"],
    "method": ["GET", "HEAD"],
    "responseHeader": ["Content-Type"],
    "maxAgeSeconds": 3600
  }
]

# Signed URLs (temporary access)
gsutil signurl -d 10m my-key.json gs://my-bucket/file.pdf

# Rsync for efficient sync
gsutil rsync -r -d ./local-folder gs://my-bucket/folder/`;

const codeCloudRun = `# Deploy a container to Cloud Run
gcloud run deploy my-service \
    --image=gcr.io/my-project/my-image:latest \
    --platform=managed \
    --region=us-central1 \
    --allow-unauthenticated \
    --memory=512Mi \
    --cpu=1 \
    --concurrency=80 \
    --timeout=300

# Deploy with environment variables
gcloud run deploy my-api \
    --image=gcr.io/my-project/api:latest \
    --set-env-vars="DATABASE_URL=postgresql://..." \
    --set-secrets="API_KEY=my-secret:latest"

# List services
gcloud run services list

# Get service URL
gcloud run services describe my-service \
    --format='value(status.url)'

# Update service
gcloud run services update my-service \
    --image=gcr.io/my-project/my-image:v2 \
    --memory=1Gi

# Scale to zero (default) or min instances
gcloud run services update my-service \
    --min-instances=1 \
    --max-instances=10

# Traffic splitting for gradual rollout
gcloud run services update my-service \
    --image=gcr.io/my-project/my-image:v2 \
    --traffic=v2=10,v1=90

# Fully managed Cloud Run job
gcloud run jobs create my-job \
    --image=gcr.io/my-project/job-image \
    --task-timeout=10m \
    --max-retries=3

# Execute job
gcloud run jobs execute my-job --wait

# YAML configuration for Cloud Run
# service.yaml:
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: my-service
spec:
  template:
    spec:
      containers:
      - image: gcr.io/my-project/image
        resources:
          limits:
            cpu: 1000m
            memory: 512Mi
        env:
        - name: ENV
          value: production`;

const codeKubernetesEngine = `# Create GKE cluster
gcloud container clusters create my-cluster \
    --zone=us-central1-a \
    --num-nodes=3 \
    --machine-type=e2-standard-2 \
    --enable-autoscaling \
    --min-nodes=2 \
    --max-nodes=10

# Get credentials
gcloud container clusters get-credentials my-cluster --zone=us-central1-a

# Deploy application
kubectl create deployment nginx --image=nginx:latest
kubectl scale deployment nginx --replicas=5

# Expose as service
kubectl expose deployment nginx \
    --type=LoadBalancer \
    --port=80 \
    --target-port=80

# Check service external IP
kubectl get services

# Create horizontal pod autoscaler
kubectl autoscale deployment nginx \
    --cpu-percent=50 \
    --min=2 \
    --max=10

# Rolling update
kubectl set image deployment/nginx nginx=nginx:1.20
kubectl rollout status deployment/nginx

# Rollback if needed
kubectl rollout undo deployment/nginx

# Create namespace
kubectl create namespace production

# Deploy with YAML
# deployment.yaml:
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
      - name: app
        image: gcr.io/my-project/app:v1
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"

kubectl apply -f deployment.yaml

# Node pool management
gcloud container node-pools create high-memory-pool \
    --cluster=my-cluster \
    --machine-type=n1-highmem-4 \
    --num-nodes=2

# Enable workload identity
gcloud container clusters update my-cluster \
    --workload-pool=my-project.svc.id.goog`;

const codeCloudFunctions = `# Deploy Cloud Function (2nd gen)
gcloud functions deploy my-function \
    --gen2 \
    --runtime=nodejs20 \
    --region=us-central1 \
    --source=. \
    --entry-point=myFunction \
    --trigger-http \
    --allow-unauthenticated

# Deploy with environment variables
gcloud functions deploy my-function \
    --set-env-vars=KEY=VALUE \
    --set-secrets=API_KEY=my-secret:latest

# Cloud Function code (Node.js)
# index.js:
exports.myFunction = async (req, res) => {
    const name = req.query.name || req.body.name || 'World';
    res.status(200).send(\`Hello \${name}!\`);
};

# Python Cloud Function
# main.py:
def my_function(request):
    name = request.args.get('name', 'World')
    return f'Hello {name}!'

# Deploy with Cloud Storage trigger
gcloud functions deploy process-file \
    --runtime=python311 \
    --trigger-resource=my-bucket \
    --trigger-event=google.storage.object.finalize

# Deploy with Pub/Sub trigger
gcloud functions deploy pubsub-function \
    --runtime=go120 \
    --trigger-topic=my-topic

# Eventarc trigger (for advanced events)
gcloud functions deploy event-function \
    --trigger-event-filters="type=google.cloud.audit.log.v1.written" \
    --trigger-event-filters="serviceName=storage.googleapis.com"

# List functions
gcloud functions list

# Get function logs
gcloud functions logs read my-function

# Delete function
gcloud functions delete my-function`;

const codeBigQuery = `# Create dataset
bq mk my_dataset

# Create table from CSV
bq load \
    --source_format=CSV \
    --autodetect \
    my_dataset.my_table \
    gs://my-bucket/data.csv

# Query data
bq query --use_legacy_sql=false \
    'SELECT name, age FROM \`my_project.my_dataset.my_table\` WHERE age > 21'

# Create partitioned table
bq mk \
    --table \
    --time_partitioning_field=timestamp \
    --clustering_fields=user_id,region \
    my_dataset.events

# Run scheduled queries
bq query \
    --use_legacy_sql=false \
    --destination_table=my_dataset.daily_summary \
    --schedule='every day 09:00' \
    --display_name='Daily Summary' \
    'SELECT DATE(timestamp) as date, COUNT(*) as events FROM \`my_dataset.raw_events\` GROUP BY date'

# Python BigQuery client
from google.cloud import bigquery

client = bigquery.Client()
query = """
    SELECT name, COUNT(*) as count
    FROM \`my_project.my_dataset.users\`
    GROUP BY name
    ORDER BY count DESC
    LIMIT 10
"""
results = client.query(query)
for row in results:
    print(f"{row.name}: {row.count}")

# Load data from pandas DataFrame
import pandas as pd
df = pd.DataFrame({'name': ['Alice', 'Bob'], 'age': [25, 30]})
table_id = "my_project.my_dataset.users"
job = client.load_table_from_dataframe(df, table_id)

# Create authorized view (restricted access)
bq mk \
    --view="SELECT * FROM \`my_project.my_dataset.sensitive\` WHERE user_id = SESSION_USER()" \
    --authorized_view \
    my_dataset.user_view

# Export query results to Cloud Storage
bq extract \
    --destination_format=CSV \
    'SELECT * FROM my_dataset.large_table' \
    gs://my-bucket/output-*.csv`;

const codePubSub = `# Create Pub/Sub topic
gcloud pubsub topics create my-topic

# Create subscription
gcloud pubsub subscriptions create my-sub \
    --topic=my-topic \
    --ack-deadline=10 \
    --message-retention-duration=7d

# Push subscription (HTTP endpoint)
gcloud pubsub subscriptions create my-push-sub \
    --topic=my-topic \
    --push-endpoint=https://my-service.run.app/webhook

# Publish message
gcloud pubsub topics publish my-topic \
    --message="Hello, Pub/Sub!" \
    --attribute=key1=value1,key2=value2

# Pull messages
gcloud pubsub subscriptions pull my-sub \
    --limit=10 \
    --auto-ack

# Python publisher
from google.cloud import pubsub_v1

publisher = pubsub_v1.PublisherClient()
topic_path = publisher.topic_path('my-project', 'my-topic')

data = "Hello, World!".encode("utf-8")
future = publisher.publish(topic_path, data, origin="python-sample")
print(future.result())

# Python subscriber
def callback(message):
    print(f"Received: {message.data}")
    message.ack()

subscriber = pubsub_v1.SubscriberClient()
subscription_path = subscriber.subscription_path('my-project', 'my-sub')
streaming_pull = subscriber.subscribe(subscription_path, callback=callback)

# Dead letter topic
gcloud pubsub subscriptions update my-sub \
    --dead-letter-topic=my-dlq \
    --max-delivery-attempts=5

# Ordering (enable ordering key)
gcloud pubsub topics create ordered-topic \
    --enable-message-ordering

# Filtering subscriptions
gcloud pubsub subscriptions create filtered-sub \
    --topic=my-topic \
    --filter="attributes.severity = 'ERROR'"`;

const codeIam = `# View IAM policy
gcloud projects get-iam-policy my-project

# Add IAM binding
gcloud projects add-iam-policy-binding my-project \
    --member="user:alice@example.com" \
    --role="roles/storage.objectViewer"

# Remove IAM binding
gcloud projects remove-iam-policy-binding my-project \
    --member="user:alice@example.com" \
    --role="roles/storage.objectViewer"

# Custom role definition
# role.yaml:
title: "Custom Viewer"
description: "Can view but not modify"
stage: "GA"
includedPermissions:
- storage.buckets.get
- storage.objects.get
- compute.instances.get

gcloud iam roles create custom_viewer \
    --project=my-project \
    --file=role.yaml

# Service account creation
gcloud iam service-accounts create my-sa \
    --display-name="My Service Account"

# Generate and download key
gcloud iam service-accounts keys create key.json \
    --iam-account=my-sa@my-project.iam.gserviceaccount.com

# Service account impersonation
gcloud compute instances create my-vm \
    --service-account=my-sa@my-project.iam.gserviceaccount.com \
    --scopes=https://www.googleapis.com/auth/cloud-platform

# Workload Identity for GKE
gcloud iam service-accounts add-iam-policy-binding my-sa@my-project.iam.gserviceaccount.com \
    --role="roles/iam.workloadIdentityUser" \
    --member="serviceAccount:my-project.svc.id.goog[default/my-ksa]"

# IAM Conditions (temporary access)
gcloud projects add-iam-policy-binding my-project \
    --member="user:temp@example.com" \
    --role="roles/editor" \
    --condition="request.time < timestamp('2024-12-31T23:59:59Z')"

# Organization policies
gcloud resource-manager org-policies describe constraints/compute.disableSerialPortAccess \
    --organization=123456789

# Audit logs configuration
gcloud projects add-iam-policy-binding my-project \
    --member="user:auditor@example.com" \
    --role="roles/logging.privateLogViewer"`;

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
            Try in Cloud Shell »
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

function ExplainTable({
  rows,
}: {
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 What each command means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {keyword}
            </code>
            <span className="text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const GoogleCloudIntroPage = () => {
  const [activeItem, setActiveItem] = useState("GCP Introduction");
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
          title="Google Cloud Tutorial"
          icon={<Cloud className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#4285F4]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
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
              <span>Google Cloud</span>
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
                GCP HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                Google Cloud Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Learn Google Cloud Platform (GCP) — Google's suite of cloud
                computing services running on the same infrastructure as Google! ☁️
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Learn Google Cloud from the ground up! No prior cloud
                    experience required. Google Cloud offers a generous free
                    tier, so you can practice without spending money. Start
                    building your cloud skills today!
                  </p>
                </div>
              </div>

              {/* ── What is Google Cloud ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Google Cloud? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Google Cloud Platform (GCP)</strong>{" "}
                    is a suite of cloud computing services offered by Google.
                    It runs on the same infrastructure that Google uses for its
                    own products like Google Search, Gmail, and YouTube.
                  </p>
                  <p>
                    GCP provides over 150+ products including computing power,
                    storage, databases, machine learning, data analytics, and
                    networking — all available on-demand over the internet.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏢</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of Google Cloud as renting a fully-equipped office
                    building. Instead of buying your own building, buying servers,
                    hiring IT staff, and managing electricity, you simply rent
                    exactly what you need. Google handles the maintenance,
                    security, and upgrades — you just focus on your business!
                  </p>
                </div>
              </section>

              {/* ── Why Google Cloud ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Choose Google Cloud? ⭐</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {[
                    { 
                      title: "Global Infrastructure", 
                      desc: "37 regions, 112 zones, 173+ edge locations worldwide. Reach users everywhere with low latency.", 
                      icon: "🌍" 
                    },
                    { 
                      title: "Industry-Leading Security", 
                      desc: "Same security that protects Google's own services. Encrypted by default, SOC, ISO, and PCI compliant.", 
                      icon: "🔒" 
                    },
                    { 
                      title: "Data Analytics & AI", 
                      desc: "Home to BigQuery, TensorFlow, Vertex AI — the best data analytics and ML tools in the cloud.", 
                      icon: "🧠" 
                    },
                    { 
                      title: "Generous Free Tier", 
                      desc: "Always-free products + $300 credit for 90 days. Try before you commit!", 
                      icon: "💰" 
                    },
                    { 
                      title: "Open Source Friendly", 
                      desc: "Supports Kubernetes, Terraform, Prometheus, and other open source tools natively.", 
                      icon: "🔄" 
                    },
                    { 
                      title: "Sustainable", 
                      caption: "100% renewable energy since 2017. Carbon neutral operations since 2007.", 
                      icon: "🌱" 
                    },
                  ].map(({ title, desc, icon, caption }) => (
                    <div
                      key={title}
                      className="bg-[#E7E9EB] p-4 sm:p-5 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="text-2xl mb-2">{icon}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc || caption}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Core Services Overview ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Core Google Cloud Services 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "💻", title: "Compute", items: ["Compute Engine (VMs)", "GKE (K8s)", "Cloud Run (Serverless)", "App Engine", "Cloud Functions"], border: "border-blue-400" },
                    { emoji: "💾", title: "Storage", items: ["Cloud Storage (S3-like)", "Cloud SQL (MySQL/PG)", "Bigtable (NoSQL)", "Firestore", "Spanner"], border: "border-green-500" },
                    { emoji: "📊", title: "Data & Analytics", items: ["BigQuery (Data Warehouse)", "Dataflow", "Pub/Sub", "Looker", "Dataproc"], border: "border-yellow-400" },
                    { emoji: "🤖", title: "AI/ML", items: ["Vertex AI", "AutoML", "Vision API", "Natural Language", "Translation"], border: "border-red-400" },
                    { emoji: "🔗", title: "Networking", items: ["VPC", "Cloud Load Balancing", "Cloud CDN", "Cloud NAT", "Cloud DNS"], border: "border-purple-400" },
                    { emoji: "🔐", title: "Security", items: ["IAM", "Cloud KMS", "Security Command Center", "Cloud Armor", "Secret Manager"], border: "border-orange-400" },
                  ].map(({ emoji, title, items, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-2 text-gray-900">
                        {title}
                      </h3>
                      <ul className="text-xs sm:text-sm text-gray-700 m-0 pl-4 space-y-1">
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Getting Started ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started with GCP 🚀</SectionHeading>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    Getting started with Google Cloud is easy. Here's what you
                    need to do:
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    { step: "1", title: "Create a Google Account", desc: "If you don't have one, create a free Google account at accounts.google.com" },
                    { step: "2", title: "Sign up for GCP Free Trial", desc: "Go to cloud.google.com and click 'Get started for free'. You'll get $300 in credits for 90 days." },
                    { step: "3", title: "Create a Project", desc: "Projects organize your GCP resources. Create your first project in the Cloud Console." },
                    { step: "4", title: "Enable Billing", desc: "Add a credit card (you won't be charged until you use up your $300 credit)." },
                    { step: "5", title: "Install gcloud CLI", desc: "Download and install the Google Cloud SDK to use gcloud commands from your terminal." },
                  ].map(({ step, title, desc }) => (
                    <div
                      key={step}
                      className="flex items-start gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                        style={{ backgroundColor: ACCENT }}
                      >
                        {step}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{title}</h4>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💰" title="Free Tier Tips" color="green">
                  Always check the <strong className="text-gray-900">Always Free</strong> products!
                  You can run an e2-micro VM, 5GB of Cloud Storage, 1GB of Cloud Functions,
                  and many other services completely free, forever!
                </TipBox>
              </section>

              {/* ── gcloud CLI ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>gcloud CLI — Your Cloud Control Center 💻</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  The <code className="bg-gray-200 px-2 py-1 rounded text-sm">gcloud</code> command-line
                  tool lets you manage Google Cloud resources directly from your terminal.
                  It's the most efficient way to work with GCP.
                </p>

                <CodeBlock id="gcloud" code={codeGcloudCli} label="gcloud CLI Examples" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "gcloud init", meaning: "Initialize the CLI and set default project." },
                    { keyword: "gcloud config", meaning: "Manage configuration settings." },
                    { keyword: "gcloud compute", meaning: "Manage Compute Engine resources." },
                    { keyword: "gsutil", meaning: "Cloud Storage command-line tool." },
                    { keyword: "gcloud container", meaning: "Manage GKE clusters." },
                    { keyword: "gcloud auth", meaning: "Handle authentication." },
                  ]}
                />
              </section>

              {/* ── Compute Engine ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Compute Engine — Virtual Machines 🖥️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Compute Engine provides scalable, high-performance virtual
                  machines. It's like having a computer in Google's data center
                  that you can access from anywhere.
                </p>

                <CodeBlock id="compute" code={codeComputeEngine} label="Compute Engine Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {[
                    { type: "e2-micro", desc: "Free tier eligible. 2 vCPU, 1GB RAM", use: "Small websites, dev/test" },
                    { type: "e2-standard-2", desc: "2 vCPU, 8GB RAM", use: "Production web apps" },
                    { type: "n2-highmem-4", desc: "4 vCPU, 32GB RAM", use: "Memory-intensive apps" },
                    { type: "c2-standard-8", desc: "8 vCPU, 32GB RAM", use: "Compute-intensive (gaming, ML)" },
                    { type: "n2d-standard-16", desc: "16 vCPU, 64GB RAM", use: "Large workloads, databases" },
                    { type: "m1-megamem-96", desc: "96 vCPU, 1.4TB RAM", use: "SAP HANA, giant in-memory DBs" },
                  ].map(({ type, desc, use }) => (
                    <div
                      key={type}
                      className="p-3 rounded-lg border-l-4 border-blue-400 bg-gray-50"
                    >
                      <p className="font-bold text-gray-900 font-mono text-xs mb-0.5">{type}</p>
                      <p className="text-xs text-gray-700 m-0">{desc}</p>
                      <p className="text-xs text-gray-500 mt-1">🎯 {use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Cloud Storage ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Storage — Object Storage 💾</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Cloud Storage is Google's object storage service. Store any
                  amount of data (images, videos, backups, logs) with high
                  durability (99.999999999% annual durability).
                </p>

                <CodeBlock id="storage" code={codeCloudStorage} label="Cloud Storage Examples" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Storage Class", "Use Case", "Min Duration", "Typical Monthly Cost"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Standard", "Frequently accessed data", "None", "$0.020/GB"],
                        ["Nearline", "Once per 30 days", "30 days", "$0.010/GB"],
                        ["Coldline", "Once per 90 days", "90 days", "$0.004/GB"],
                        ["Archive", "Once per 365 days", "365 days", "$0.0012/GB"],
                      ].map(([class_, use, duration, cost]) => (
                        <tr key={class_} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{class_}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{use}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{duration}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Cloud Run ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Run — Serverless Containers 🚀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Cloud Run lets you run stateless containers in a fully
                  managed serverless environment. It automatically scales from
                  zero to thousands of instances based on traffic.
                </p>

                <CodeBlock id="cloudrun" code={codeCloudRun} label="Cloud Run Examples" {...cbp} />

                <TipBox emoji="⚡" title="Cloud Run Advantages" color="blue">
                  You only pay per request while your container is handling traffic.
                  Scale to zero means you pay <strong className="text-gray-900">nothing</strong> when
                  your service isn't being used — perfect for development and low-traffic apps!
                </TipBox>
              </section>

              {/* ── Google Kubernetes Engine ─────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GKE — Managed Kubernetes 🎯</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Google Kubernetes Engine (GKE) is a managed Kubernetes service.
                  It's the same technology that Google uses internally to run
                  billions of containers weekly.
                </p>

                <CodeBlock id="gke" code={codeKubernetesEngine} label="GKE Examples" {...cbp} />
              </section>

              {/* ── Cloud Functions ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Cloud Functions — Event-Driven Code 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Cloud Functions is a lightweight serverless compute solution.
                  Write simple, single-purpose functions that respond to cloud
                  events without managing servers.
                </p>

                <CodeBlock id="functions" code={codeCloudFunctions} label="Cloud Functions Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {[
                    { trigger: "HTTP", use: "Webhooks, APIs, form submissions" },
                    { trigger: "Cloud Storage", use: "Image processing, file validation" },
                    { trigger: "Pub/Sub", use: "Event processing, data pipelines" },
                    { trigger: "Firestore", use: "Data validation, notifications" },
                    { trigger: "Cloud Scheduler", use: "Cron jobs, scheduled tasks" },
                    { trigger: "Cloud Logging", use: "Log processing, alerts" },
                  ].map(({ trigger, use }) => (
                    <div
                      key={trigger}
                      className="p-3 rounded-lg border-l-4 border-green-400 bg-gray-50"
                    >
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{trigger}</p>
                      <p className="text-xs text-gray-600 m-0">→ {use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── BigQuery ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>BigQuery — Data Warehouse 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  BigQuery is Google's serverless, highly scalable data warehouse.
                  Run super-fast SQL queries on terabytes or petabytes of data
                  in seconds.
                </p>

                <CodeBlock id="bigquery" code={codeBigQuery} label="BigQuery Examples" {...cbp} />

                <TipBox emoji="⚡" title="BigQuery Magic" color="yellow">
                  BigQuery separates storage and compute. You pay for the data
                  you store and the queries you run. It can scan a petabyte of
                  data in under a minute!
                </TipBox>
              </section>

              {/* ── Pub/Sub ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Pub/Sub — Messaging & Events 📨</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Pub/Sub is an asynchronous messaging service that decouples
                  services that produce events from services that process events.
                </p>

                <CodeBlock id="pubsub" code={codePubSub} label="Pub/Sub Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  <div className="p-3 rounded-lg border-l-4 border-blue-400 bg-blue-50">
                    <p className="font-bold text-gray-900 text-sm mb-1">📤 Publisher</p>
                    <p className="text-xs text-gray-600 m-0">Sends messages to a topic. Could be an app, a service, or a Cloud Function.</p>
                  </div>
                  <div className="p-3 rounded-lg border-l-4 border-green-400 bg-green-50">
                    <p className="font-bold text-gray-900 text-sm mb-1">📥 Subscriber</p>
                    <p className="text-xs text-gray-600 m-0">Receives messages from a subscription. Could be a service, Cloud Function, or data pipeline.</p>
                  </div>
                </div>
              </section>

              {/* ── IAM & Security ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>IAM — Identity & Access Management 🔐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  IAM lets you control who can do what on your Google Cloud
                  resources. Follow the principle of least privilege — give
                  only the permissions needed.
                </p>

                <CodeBlock id="iam" code={codeIam} label="IAM Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                  {[
                    { role: "roles/viewer", desc: "Can view resources, not modify" },
                    { role: "roles/editor", desc: "Can view and modify" },
                    { role: "roles/owner", desc: "Full control + billing management" },
                  ].map(({ role, desc }) => (
                    <div
                      key={role}
                      className="p-3 rounded-lg border-l-4 border-purple-400 bg-gray-50"
                    >
                      <p className="font-bold text-gray-900 font-mono text-xs mb-0.5">{role}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Pricing & Cost Management ────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Understanding GCP Pricing 💰</SectionHeading>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    Google Cloud offers transparent pricing with several ways to save:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
                  {[
                    { title: "Pay-as-you-go", desc: "No upfront costs. Pay only for what you use (per second for many services).", icon: "💳" },
                    { title: "Sustained Use Discounts", desc: "Automatic discounts for running VMs for a significant portion of the month.", icon: "🔄" },
                    { title: "Committed Use Discounts", desc: "Reserve resources for 1-3 years and save up to 57% on VMs.", icon: "📅" },
                    { title: "Free Tier", desc: "Always free products + $300 credit for 90 days to try everything.", icon: "🎁" },
                  ].map(({ title, desc, icon }) => (
                    <div
                      key={title}
                      className="p-3 rounded-lg border-l-4 border-green-400 bg-gray-50"
                    >
                      <div className="text-xl mb-1">{icon}</div>
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{title}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💡" title="Cost Saving Tips" color="yellow">
                  • Use <strong className="text-gray-900">Preemptible VMs</strong> for batch jobs (save 60-80%)<br />
                  • Set up <strong className="text-gray-900">budget alerts</strong> to avoid surprises<br />
                  • Use <strong className="text-gray-900">Cloud Run</strong> instead of VMs for web apps<br />
                  • Delete unused resources (especially IP addresses and snapshots)
                </TipBox>
              </section>

              {/* ── Companies Using GCP ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses Google Cloud? 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6">
                  {[
                    { name: "Spotify", logo: "🎵", desc: "Data analytics and machine learning" },
                    { name: "Twitter", logo: "🐦", desc: "Data processing and anti-abuse" },
                    { name: "PayPal", logo: "💰", desc: "Security and fraud detection" },
                    { name: "HSBC", logo: "🏦", desc: "Global banking infrastructure" },
                    { name: "UPS", logo: "📦", desc: "Logistics and tracking" },
                    { name: "Etsy", logo: "🛍️", desc: "Search and recommendations" },
                    { name: "Snap", logo: "👻", desc: "User data processing" },
                    { name: "Bloomberg", logo: "📊", desc: "Financial data analytics" },
                  ].map(({ name, logo, desc }) => (
                    <div
                      key={name}
                      className="bg-gray-50 p-3 rounded-lg text-center hover:shadow-md transition-shadow"
                    >
                      <div className="text-2xl mb-1">{logo}</div>
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                      <p className="text-xs text-gray-500 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── GCP vs AWS vs Azure ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>GCP vs AWS vs Azure ⚖️</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[500px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">GCP</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">AWS</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Azure</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Compute", "Compute Engine", "EC2", "Virtual Machines"],
                        ["Serverless", "Cloud Run", "Lambda", "Functions"],
                        ["Containers", "GKE", "EKS", "AKS"],
                        ["Object Storage", "Cloud Storage", "S3", "Blob Storage"],
                        ["Data Warehouse", "BigQuery", "Redshift", "Synapse"],
                        ["ML/AI", "Vertex AI", "SageMaker", "Azure ML"],
                        ["Global Regions", "37", "31", "60+"],
                        ["Free Tier", "$300 + always free", "12 months + limited", "$200 + always free"],
                      ].map((row) => (
                        <tr key={row[0]} className="bg-white hover:bg-gray-50">
                          {row.map((cell, i) => (
                            <td key={i} className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Certification Path ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Google Cloud Certifications 🎓</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
                  {[
                    { level: "Foundation", cert: "Cloud Digital Leader", cost: "$99", desc: "For business leaders and non-engineers" },
                    { level: "Associate", cert: "Cloud Engineer", cost: "$125", desc: "Deploy and manage GCP solutions" },
                    { level: "Professional", cert: "Cloud Architect", cost: "$200", desc: "Design and plan GCP architecture" },
                    { level: "Professional", cert: "Data Engineer", cost: "$200", desc: "Data processing and ML pipelines" },
                    { level: "Professional", cert: "DevOps Engineer", cost: "$200", desc: "CI/CD and site reliability" },
                    { level: "Professional", cert: "Security Engineer", cost: "$200", desc: "Cloud security and compliance" },
                  ].map(({ level, cert, cost, desc }) => (
                    <div
                      key={cert}
                      className="p-3 rounded-lg border-l-4 border-orange-400 bg-gray-50"
                    >
                      <p className="text-xs text-gray-500 mb-0.5">{level} | {cost}</p>
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{cert}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🎓" title="Learning Path" color="blue">
                  Start with <strong className="text-gray-900">Cloud Digital Leader</strong> (non-technical),
                  then <strong className="text-gray-900">Associate Cloud Engineer</strong>, finally
                  <strong className="text-gray-900"> Professional Cloud Architect</strong>. Google offers
                  free training on <strong className="text-gray-900">cloudskillsboost.google</strong>!
                </TipBox>
              </section>

              {/* ── GCP Cheatsheet ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[420px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Task", "gcloud Command", "Console Path"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["List projects", "gcloud projects list", "IAM & Admin > Projects"],
                        ["Create VM", "gcloud compute instances create", "Compute Engine > VM Instances"],
                        ["SSH into VM", "gcloud compute ssh", "Compute Engine > VM Instances > SSH"],
                        ["Create bucket", "gsutil mb", "Cloud Storage > Buckets"],
                        ["Upload file", "gsutil cp", "Cloud Storage > Buckets > Upload"],
                        ["Create GKE cluster", "gcloud container clusters create", "Kubernetes Engine > Clusters"],
                        ["Deploy to Cloud Run", "gcloud run deploy", "Cloud Run > Create Service"],
                        ["Run query", "bq query", "BigQuery > Editor"],
                        ["Create Pub/Sub topic", "gcloud pubsub topics create", "Pub/Sub > Topics"],
                        ["View IAM policy", "gcloud projects get-iam-policy", "IAM & Admin > IAM"],
                      ].map(([task, cmd, console]) => (
                        <tr key={task} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{task}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{cmd}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-xs text-gray-500">{console}</td>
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
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Google Cloud runs on the same infrastructure that serves billions of users across Google Search, Gmail, and YouTube.",
                      "BigQuery can query petabytes of data in seconds using Google's internal 'Colossus' file system.",
                      "Cloud Spanner is the first globally distributed relational database service that offers strong consistency.",
                      "Google Cloud has been carbon-neutral since 2007 and matches 100% of its energy consumption with renewable energy.",
                      "The gcloud CLI has over 500 commands covering all GCP services — all available from your terminal!",
                      "Google Cloud's network spans over 100+ edge locations and 37 regions connected by Google's private fiber.",
                      "You can run TensorFlow training jobs on TPUs (Tensor Processing Units) — custom chips designed by Google.",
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
                  GCP HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Try Cloud Shell
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Launch Cloud Shell directly in your browser — no setup
                    required. Get a free Linux VM with gcloud pre-installed!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Cloud Shell
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      GCP Certification Guide
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for Google Cloud certifications with official
                    study guides, practice exams, and hands-on labs.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    View Certification Paths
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

export default GoogleCloudIntroPage;