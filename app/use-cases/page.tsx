import { Code, Laptop, Server, Database, Cloud, GitBranch } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";

export default function UseCasesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Code className="h-3 w-3 mr-1" />
          Use Cases
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Use Cases ของ Docker
        </h1>
        <p className="text-xl text-muted-foreground">
          ตัวอย่างการใช้งาน Docker ในสถานการณ์จริง
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="development" className="mb-8">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="microservices">Microservices</TabsTrigger>
          <TabsTrigger value="cicd">CI/CD</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
        </TabsList>

        {/* Development Environment */}
        <TabsContent value="development" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Laptop className="h-6 w-6 text-blue-500" />
                </div>
                <CardTitle>Development Environment</CardTitle>
              </div>
              <CardDescription>
                สร้างสภาพแวดล้อมพัฒนาที่สม่ำเสมอสำหรับทั้งทีม
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                ใช้ Docker เพื่อให้ทุกคนในทีมมีสภาพแวดล้อมการพัฒนาเหมือนกันทุกประการ
                ไม่ต้องติดตั้ง dependencies บนเครื่องตัวเอง
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">ประโยชน์:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• ไม่มีปัญหา "ในเครื่องผมทำงานนะ"</li>
                  <li>• Developer ใหม่ setup ได้ง่ายและเร็ว</li>
                  <li>• ทดสอบได้หลาย version ของ dependencies</li>
                  <li>• ไม่ทำให้เครื่องตัวเองรก</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">ตัวอย่าง: Full Stack Development</h4>
                <CodeBlock
                  code={`version: '3.8'

services:
  # Frontend Development Server
  frontend:
    build:
      context: ./frontend
      target: development
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
    command: npm run dev

  # Backend API Development Server
  backend:
    build:
      context: ./backend
      target: development
    ports:
      - "4000:4000"
    volumes:
      - ./backend:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@db:5432/dev
    depends_on:
      - db
    command: npm run dev

  # Development Database
  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=dev
    ports:
      - "5432:5432"
    volumes:
      - postgres-dev:/var/lib/postgresql/data

  # Redis for caching
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres-dev:`}
                  language="yaml"
                  filename="docker-compose.dev.yml"
                  showLineNumbers
                />
                <p className="text-sm text-muted-foreground">
                  รันด้วย: <code className="text-xs bg-muted px-1 py-0.5 rounded">docker compose -f docker-compose.dev.yml up</code>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Microservices */}
        <TabsContent value="microservices" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Server className="h-6 w-6 text-purple-500" />
                </div>
                <CardTitle>Microservices Architecture</CardTitle>
              </div>
              <CardDescription>
                แยก application เป็น services เล็กๆ ที่ทำงานอิสระ
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Docker เหมาะสำหรับ microservices เพราะแต่ละ service สามารถรันใน container แยกกัน
                ใช้ technology stack ที่ต่างกันได้ และ scale แยกกันได้
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">ประโยชน์:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• แต่ละ service ใช้ technology ที่เหมาะสมที่สุด</li>
                  <li>• Scale แต่ละ service แยกกันได้</li>
                  <li>• Deploy และ update แยกกันได้</li>
                  <li>• ทีมทำงานแยกกันได้โดยไม่กระทบกัน</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">ตัวอย่าง: E-commerce Microservices</h4>
                <CodeBlock
                  code={`version: '3.8'

services:
  # API Gateway (Node.js)
  gateway:
    build: ./gateway
    ports:
      - "80:3000"
    environment:
      - USER_SERVICE_URL=http://user-service:3001
      - PRODUCT_SERVICE_URL=http://product-service:3002
      - ORDER_SERVICE_URL=http://order-service:3003
    depends_on:
      - user-service
      - product-service
      - order-service

  # User Service (Node.js)
  user-service:
    build: ./services/user
    environment:
      - DATABASE_URL=postgresql://postgres:password@user-db:5432/users
      - REDIS_URL=redis://redis:6379
    depends_on:
      - user-db
      - redis

  # Product Service (Python)
  product-service:
    build: ./services/product
    environment:
      - DATABASE_URL=postgresql://postgres:password@product-db:5432/products
    depends_on:
      - product-db

  # Order Service (Go)
  order-service:
    build: ./services/order
    environment:
      - DATABASE_URL=postgresql://postgres:password@order-db:5432/orders
      - RABBITMQ_URL=amqp://rabbitmq:5672
    depends_on:
      - order-db
      - rabbitmq

  # Databases
  user-db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=users
      - POSTGRES_PASSWORD=password
    volumes:
      - user-data:/var/lib/postgresql/data

  product-db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=products
      - POSTGRES_PASSWORD=password
    volumes:
      - product-data:/var/lib/postgresql/data

  order-db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=orders
      - POSTGRES_PASSWORD=password
    volumes:
      - order-data:/var/lib/postgresql/data

  # Message Queue
  rabbitmq:
    image: rabbitmq:3-management-alpine
    ports:
      - "15672:15672"

  # Cache
  redis:
    image: redis:7-alpine

volumes:
  user-data:
  product-data:
  order-data:`}
                  language="yaml"
                  filename="docker-compose.yml"
                  showLineNumbers
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CI/CD */}
        <TabsContent value="cicd" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <GitBranch className="h-6 w-6 text-green-500" />
                </div>
                <CardTitle>CI/CD Pipeline</CardTitle>
              </div>
              <CardDescription>
                ใช้ Docker ใน Continuous Integration และ Continuous Deployment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Docker ทำให้ CI/CD pipeline สม่ำเสมอและเชื่อถือได้
                เพราะ build และ test ในสภาพแวดล้อมเดียวกับ production
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">ประโยชน์:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Build และ test ในสภาพแวดล้อมที่เหมือน production</li>
                  <li>• รัน tests แบบ parallel ได้</li>
                  <li>• Deploy ได้เร็วและปลอดภัย</li>
                  <li>• Rollback ได้ง่าย</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">ตัวอย่าง: GitHub Actions Workflow</h4>
                <CodeBlock
                  code={`name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build test image
        run: docker build -t myapp:test --target test .
      
      - name: Run tests
        run: docker run myapp:test npm test
      
      - name: Run linting
        run: docker run myapp:test npm run lint

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Build production image
        run: docker build -t myapp:latest .
      
      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: \${{ secrets.DOCKER_USERNAME }}
          password: \${{ secrets.DOCKER_PASSWORD }}
      
      - name: Push to Docker Hub
        run: |
          docker tag myapp:latest myusername/myapp:latest
          docker tag myapp:latest myusername/myapp:\${{ github.sha }}
          docker push myusername/myapp:latest
          docker push myusername/myapp:\${{ github.sha }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to production
        run: |
          # SSH to production server and pull new image
          ssh user@production-server "docker pull myusername/myapp:latest && docker compose up -d"`}
                  language="yaml"
                  filename=".github/workflows/ci-cd.yml"
                  showLineNumbers
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Database */}
        <TabsContent value="database" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Database className="h-6 w-6 text-orange-500" />
                </div>
                <CardTitle>Database Containers</CardTitle>
              </div>
              <CardDescription>
                ใช้ Docker สำหรับ databases ใน development และ testing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                ใช้ Docker รัน databases สำหรับ development ไม่ต้องติดตั้งบนเครื่อง
                สามารถรันหลาย version พร้อมกันได้
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">ประโยชน์:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• ไม่ต้องติดตั้ง database บนเครื่อง</li>
                  <li>• รันหลาย version พร้อมกันได้</li>
                  <li>• ลบและสร้างใหม่ได้ง่าย</li>
                  <li>• ใช้ version เดียวกับ production</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">ตัวอย่าง: Multiple Databases</h4>
                <CodeBlock
                  code={`version: '3.8'

services:
  # PostgreSQL
  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    ports:
      - "5432:5432"
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./init-scripts:/docker-entrypoint-initdb.d

  # MySQL
  mysql:
    image: mysql:8
    environment:
      - MYSQL_ROOT_PASSWORD=password
      - MYSQL_DATABASE=myapp
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql

  # MongoDB
  mongodb:
    image: mongo:7
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=password
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  # Redis
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data

  # Elasticsearch
  elasticsearch:
    image: elasticsearch:8.11.0
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
    ports:
      - "9200:9200"
    volumes:
      - elastic-data:/usr/share/elasticsearch/data

volumes:
  postgres-data:
  mysql-data:
  mongo-data:
  redis-data:
  elastic-data:`}
                  language="yaml"
                  filename="docker-compose.yml"
                  showLineNumbers
                />
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">การใช้งาน</h4>
                <CodeBlock
                  code={`# เริ่ม databases ทั้งหมด
docker compose up -d

# เชื่อมต่อ PostgreSQL
psql -h localhost -U postgres -d myapp

# เชื่อมต่อ MongoDB
mongosh mongodb://admin:password@localhost:27017

# ดู logs
docker compose logs -f postgres

# หยุดและลบทุกอย่าง
docker compose down -v`}
                  language="bash"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
