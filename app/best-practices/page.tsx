import { Lightbulb, Shield, Zap, Package, FileCode, CheckCircle2, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";

export default function BestPracticesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Lightbulb className="h-3 w-3 mr-1" />
          Best Practices
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Docker Best Practices
        </h1>
        <p className="text-xl text-muted-foreground">
          เทคนิคและแนวทางปฏิบัติที่ดีสำหรับการใช้งาน Docker
        </p>
      </div>

      {/* Dockerfile Best Practices */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <FileCode className="h-6 w-6 text-blue-500" />
            </div>
            <CardTitle>Dockerfile Best Practices</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Use .dockerignore */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ใช้ .dockerignore</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              สร้างไฟล์ .dockerignore เพื่อไม่ให้ copy ไฟล์ที่ไม่จำเป็นเข้า image
            </p>
            <CodeBlock
              code={`# .dockerignore
node_modules
npm-debug.log
.git
.gitignore
.env
.env.local
dist
build
coverage
.DS_Store
*.md
.vscode
.idea`}
              language="text"
              filename=".dockerignore"
            />
          </div>

          <Separator />

          {/* Multi-stage builds */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ใช้ Multi-stage Builds</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              แยก build stage และ runtime stage เพื่อลดขนาด image
            </p>
            <CodeBlock
              code={`# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine AS production
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]`}
              language="dockerfile"
              filename="Dockerfile"
            />
          </div>

          <Separator />

          {/* Layer caching */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">เรียง Layers ให้เหมาะสม</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              ใส่คำสั่งที่เปลี่ยนบ่อยไว้ท้ายสุด เพื่อใช้ประโยชน์จาก cache
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Badge variant="destructive" className="mb-2">❌ ไม่ดี</Badge>
                <CodeBlock
                  code={`FROM node:18-alpine
WORKDIR /app
# Copy ทุกอย่างก่อน
COPY . .
# ติดตั้งทีหลัง
RUN npm install`}
                  language="dockerfile"
                />
              </div>
              <div>
                <Badge variant="default" className="mb-2 bg-green-500">✅ ดี</Badge>
                <CodeBlock
                  code={`FROM node:18-alpine
WORKDIR /app
# Copy package.json ก่อน
COPY package*.json ./
# ติดตั้ง dependencies
RUN npm ci
# Copy source code ทีหลัง
COPY . .`}
                  language="dockerfile"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Minimize layers */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">รวม RUN commands</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              รวมคำสั่ง RUN หลายๆ คำสั่งเป็นคำสั่งเดียวเพื่อลด layers
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Badge variant="destructive" className="mb-2">❌ ไม่ดี</Badge>
                <CodeBlock
                  code={`RUN apt-get update
RUN apt-get install -y curl
RUN apt-get install -y git
RUN apt-get clean`}
                  language="dockerfile"
                />
              </div>
              <div>
                <Badge variant="default" className="mb-2 bg-green-500">✅ ดี</Badge>
                <CodeBlock
                  code={`RUN apt-get update && \\
    apt-get install -y \\
        curl \\
        git && \\
    apt-get clean && \\
    rm -rf /var/lib/apt/lists/*`}
                  language="dockerfile"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Best Practices */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-red-500/10">
              <Shield className="h-6 w-6 text-red-500" />
            </div>
            <CardTitle>Security Best Practices</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Don't run as root */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ไม่ run เป็น root user</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              สร้าง user ใหม่และใช้ USER instruction
            </p>
            <CodeBlock
              code={`FROM node:18-alpine

# สร้าง user และ group
RUN addgroup -g 1001 -S nodejs && \\
    adduser -S nodejs -u 1001

WORKDIR /app
COPY --chown=nodejs:nodejs . .

# เปลี่ยนเป็น non-root user
USER nodejs

CMD ["node", "index.js"]`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* Use official images */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ใช้ Official Images</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              ใช้ official images จาก Docker Hub และระบุ version ที่ชัดเจน
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Badge variant="destructive" className="mb-2">❌ ไม่ดี</Badge>
                <CodeBlock
                  code={`FROM node:latest
FROM someuser/custom-node`}
                  language="dockerfile"
                />
              </div>
              <div>
                <Badge variant="default" className="mb-2 bg-green-500">✅ ดี</Badge>
                <CodeBlock
                  code={`FROM node:18-alpine
FROM node:18.19.0-alpine3.19`}
                  language="dockerfile"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Scan for vulnerabilities */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">Scan หา Vulnerabilities</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              ใช้เครื่องมือ scan หาช่องโหว่ใน images
            </p>
            <CodeBlock
              code={`# ใช้ Docker Scout
docker scout cves my-image:latest

# หรือใช้ Trivy
trivy image my-image:latest

# ใช้ Snyk
snyk container test my-image:latest`}
              language="bash"
            />
          </div>

          <Separator />

          {/* Don't store secrets */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <h3 className="font-semibold">ไม่เก็บ Secrets ใน Image</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              ใช้ environment variables หรือ secrets management แทน
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Badge variant="destructive" className="mb-2">❌ อันตราย</Badge>
                <CodeBlock
                  code={`# ไม่ควรทำ!
ENV API_KEY=secret123
COPY .env .
RUN echo "password" > /app/pass.txt`}
                  language="dockerfile"
                />
              </div>
              <div>
                <Badge variant="default" className="mb-2 bg-green-500">✅ ปลอดภัย</Badge>
                <CodeBlock
                  code={`# ใช้ environment variables
docker run -e API_KEY=\${API_KEY} my-app

# หรือใช้ secrets
docker run --secret id=api_key my-app`}
                  language="bash"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Best Practices */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Zap className="h-6 w-6 text-green-500" />
            </div>
            <CardTitle>Performance Best Practices</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Use alpine images */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ใช้ Alpine Images</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Alpine Linux มีขนาดเล็กมาก ทำให้ image เบาและ pull เร็วขึ้น
            </p>
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold mb-1">node:18</p>
                  <p className="text-muted-foreground">~1 GB</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">node:18-alpine</p>
                  <p className="text-muted-foreground">~180 MB</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Minimize image size */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ลดขนาด Image</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              ลบไฟล์ที่ไม่จำเป็นและใช้ --no-install-recommends
            </p>
            <CodeBlock
              code={`FROM ubuntu:22.04

RUN apt-get update && \\
    apt-get install -y --no-install-recommends \\
        curl \\
        ca-certificates && \\
    # ลบ cache
    apt-get clean && \\
    rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* Use BuildKit */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">ใช้ BuildKit</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              BuildKit ทำให้ build เร็วขึ้นและมีฟีเจอร์เพิ่มเติม
            </p>
            <CodeBlock
              code={`# เปิดใช้ BuildKit
export DOCKER_BUILDKIT=1

# หรือใช้ในคำสั่ง build
DOCKER_BUILDKIT=1 docker build -t my-app .

# ใช้ cache mounts
RUN --mount=type=cache,target=/root/.npm \\
    npm install`}
              language="bash"
            />
          </div>
        </CardContent>
      </Card>

      {/* General Best Practices */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Package className="h-6 w-6 text-purple-500" />
            </div>
            <CardTitle>General Best Practices</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ Health Checks</h3>
                <p className="text-sm text-muted-foreground">
                  เพิ่ม HEALTHCHECK ใน Dockerfile เพื่อให้ Docker รู้ว่า container ทำงานปกติหรือไม่
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Tag Images อย่างชัดเจน</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ semantic versioning และอย่าใช้ :latest ใน production
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ .env Files</h3>
                <p className="text-sm text-muted-foreground">
                  แยก configuration ออกจาก code ด้วย environment variables
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Monitor Resources</h3>
                <p className="text-sm text-muted-foreground">
                  ตั้งค่า resource limits (CPU, memory) สำหรับ containers
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Log Management</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ logging drivers และส่ง logs ไปยัง centralized logging system
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Regular Updates</h3>
                <p className="text-sm text-muted-foreground">
                  อัพเดท base images และ dependencies เป็นประจำ
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
