import { Boxes, Layers, Network, CheckCircle2, FileCode } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";

export default function DockerComposePage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Boxes className="h-3 w-3 mr-1" />
          Docker Compose
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Docker Compose คืออะไร?
        </h1>
        <p className="text-xl text-muted-foreground">
          จัดการหลาย Container พร้อมกันอย่างง่ายดายด้วย Docker Compose
        </p>
      </div>

      {/* Introduction */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Docker Compose คืออะไร?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Docker Compose</strong> คือเครื่องมือสำหรับ{" "}
            <strong className="text-foreground">กำหนดและรันแอปพลิเคชันที่ประกอบด้วยหลาย Container</strong>{" "}
            โดยใช้ไฟล์ YAML เพียงไฟล์เดียว
          </p>
          <p className="text-muted-foreground leading-relaxed">
            แทนที่จะต้องรัน <code className="text-xs bg-muted px-1 py-0.5 rounded">docker run</code> หลายครั้ง
            เราสามารถกำหนดทุกอย่างใน <code className="text-xs bg-muted px-1 py-0.5 rounded">docker-compose.yml</code>{" "}
            แล้วรันทั้งหมดพร้อมกันด้วยคำสั่งเดียว
          </p>
        </CardContent>
      </Card>

      {/* Why Use Docker Compose */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ทำไมต้องใช้ Docker Compose?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">จัดการง่าย</h3>
                <p className="text-sm text-muted-foreground">
                  กำหนด configuration ทั้งหมดในไฟล์เดียว ไม่ต้องจำคำสั่งยาวๆ
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Reproducible</h3>
                <p className="text-sm text-muted-foreground">
                  ทุกคนในทีมใช้ configuration เดียวกัน สภาพแวดล้อมเหมือนกันทุกเครื่อง
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Networking อัตโนมัติ</h3>
                <p className="text-sm text-muted-foreground">
                  Containers สามารถคุยกันได้โดยอัตโนมัติผ่าน service name
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">รัน/หยุดพร้อมกัน</h3>
                <p className="text-sm text-muted-foreground">
                  เริ่มหรือหยุดทุก services ด้วยคำสั่งเดียว
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Example */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ตัวอย่างพื้นฐาน</CardTitle>
          <CardDescription>
            docker-compose.yml สำหรับ Web App + Database
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            code={`version: '3.8'

services:
  # Web Application
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
    depends_on:
      - db
    volumes:
      - ./src:/app/src
    networks:
      - app-network

  # PostgreSQL Database
  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-network

volumes:
  postgres-data:

networks:
  app-network:
    driver: bridge`}
            language="yaml"
            filename="docker-compose.yml"
            showLineNumbers
          />

          <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
            <h4 className="font-semibold">คำอธิบาย:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• <strong className="text-foreground">services:</strong> กำหนด containers ที่ต้องการรัน</li>
              <li>• <strong className="text-foreground">build:</strong> build image จาก Dockerfile ใน directory ปัจจุบัน</li>
              <li>• <strong className="text-foreground">ports:</strong> map port จาก host ไปยัง container</li>
              <li>• <strong className="text-foreground">environment:</strong> ตั้งค่า environment variables</li>
              <li>• <strong className="text-foreground">depends_on:</strong> บอกว่า service นี้ต้องรอ service อื่นเริ่มก่อน</li>
              <li>• <strong className="text-foreground">volumes:</strong> mount volumes สำหรับเก็บข้อมูลถาวร</li>
              <li>• <strong className="text-foreground">networks:</strong> กำหนด network สำหรับให้ containers คุยกันได้</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Commands */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>คำสั่ง Docker Compose</CardTitle>
          <CardDescription>
            คำสั่งที่ใช้บ่อยสำหรับจัดการ Docker Compose
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge>docker compose up</Badge>
              <span className="text-sm text-muted-foreground">สร้างและเริ่ม containers</span>
            </div>
            <CodeBlock
              code={`# รัน services ทั้งหมด
docker compose up

# รันใน background
docker compose up -d

# build images ใหม่ก่อนรัน
docker compose up --build`}
              language="bash"
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge>docker compose down</Badge>
              <span className="text-sm text-muted-foreground">หยุดและลบ containers</span>
            </div>
            <CodeBlock
              code={`# หยุดและลบ containers
docker compose down

# ลบรวม volumes
docker compose down -v

# ลบรวม images
docker compose down --rmi all`}
              language="bash"
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge>docker compose ps</Badge>
              <span className="text-sm text-muted-foreground">ดูสถานะ services</span>
            </div>
            <CodeBlock
              code="docker compose ps"
              language="bash"
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge>docker compose logs</Badge>
              <span className="text-sm text-muted-foreground">ดู logs</span>
            </div>
            <CodeBlock
              code={`# ดู logs ทั้งหมด
docker compose logs

# ดู logs แบบ real-time
docker compose logs -f

# ดู logs ของ service เฉพาะ
docker compose logs web`}
              language="bash"
            />
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge>docker compose exec</Badge>
              <span className="text-sm text-muted-foreground">รันคำสั่งใน service</span>
            </div>
            <CodeBlock
              code={`# เข้าไปใน container
docker compose exec web bash

# รันคำสั่ง
docker compose exec db psql -U postgres`}
              language="bash"
            />
          </div>
        </CardContent>
      </Card>

      {/* Advanced Example */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ตัวอย่างขั้นสูง: Full Stack Application</CardTitle>
          <CardDescription>
            Web App + API + Database + Redis + Nginx
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            code={`version: '3.8'

services:
  # Frontend (Next.js)
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://api:4000
    depends_on:
      - api
    networks:
      - app-network

  # Backend API (Node.js)
  api:
    build:
      context: ./api
      dockerfile: Dockerfile
    ports:
      - "4000:4000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    volumes:
      - ./api/src:/app/src
    networks:
      - app-network

  # PostgreSQL Database
  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Redis Cache
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - app-network

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - frontend
      - api
    networks:
      - app-network

volumes:
  postgres-data:
  redis-data:

networks:
  app-network:
    driver: bridge`}
            language="yaml"
            filename="docker-compose.yml"
            showLineNumbers
          />
        </CardContent>
      </Card>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>Best Practices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ .env file</h3>
                <p className="text-sm text-muted-foreground">
                  เก็บ sensitive data ใน .env file แทนที่จะเขียนใน docker-compose.yml
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ named volumes</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ named volumes แทน bind mounts สำหรับข้อมูลที่ต้องการเก็บถาวร
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">กำหนด resource limits</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ deploy.resources เพื่อจำกัดการใช้ CPU และ memory
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ healthcheck</h3>
                <p className="text-sm text-muted-foreground">
                  เพิ่ม healthcheck เพื่อให้ Docker รู้ว่า service พร้อมใช้งานหรือยัง
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">แยก compose files</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ docker-compose.override.yml สำหรับ development และ docker-compose.prod.yml สำหรับ production
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
