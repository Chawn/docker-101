import { FileCode, Layers, Settings, Play, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CodeBlock } from "@/components/code-block";

export default function DockerfilePage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <FileCode className="h-3 w-3 mr-1" />
          Dockerfile
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Dockerfile คืออะไร?
        </h1>
        <p className="text-xl text-muted-foreground">
          เรียนรู้การสร้าง Docker Image ด้วย Dockerfile
        </p>
      </div>

      {/* Introduction */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Dockerfile คืออะไร?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Dockerfile</strong> คือ{" "}
            <strong className="text-foreground">text file</strong> ที่บรรจุคำสั่งสำหรับสร้าง Docker Image
            เปรียบเสมือนสูตรอาหารที่บอกว่าต้องใช้วัตถุดิบอะไรบ้าง และทำตามขั้นตอนไหน
          </p>
          <p className="text-muted-foreground leading-relaxed">
            แต่ละบรรทัดใน Dockerfile จะสร้าง layer ใหม่ใน Image
            ทำให้ Docker สามารถ cache และ reuse layers ได้ ประหยัดเวลาและพื้นที่
          </p>
        </CardContent>
      </Card>

      {/* Basic Instructions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>คำสั่งพื้นฐานใน Dockerfile</CardTitle>
          <CardDescription>
            คำสั่งที่ใช้บ่อยและจำเป็นต้องรู้
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* FROM */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">FROM</Badge>
              <span className="text-sm text-muted-foreground">กำหนด base image</span>
            </div>
            <p className="text-sm text-muted-foreground">
              คำสั่งแรกใน Dockerfile ต้องเป็น FROM เสมอ ใช้กำหนด base image ที่จะใช้เป็นพื้นฐาน
            </p>
            <CodeBlock
              code={`FROM node:18-alpine\n# หรือ\nFROM python:3.11-slim`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* WORKDIR */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">WORKDIR</Badge>
              <span className="text-sm text-muted-foreground">กำหนด working directory</span>
            </div>
            <p className="text-sm text-muted-foreground">
              กำหนด directory ที่จะใช้ทำงาน คำสั่งถัดไปจะทำงานใน directory นี้
            </p>
            <CodeBlock
              code="WORKDIR /app"
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* COPY */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">COPY</Badge>
              <span className="text-sm text-muted-foreground">คัดลอกไฟล์เข้า image</span>
            </div>
            <p className="text-sm text-muted-foreground">
              คัดลอกไฟล์หรือ directory จาก host เข้าไปใน image
            </p>
            <CodeBlock
              code={`COPY package.json .\nCOPY . .`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* RUN */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">RUN</Badge>
              <span className="text-sm text-muted-foreground">รันคำสั่งขณะ build</span>
            </div>
            <p className="text-sm text-muted-foreground">
              รันคำสั่งใน shell ขณะ build image เช่น ติดตั้ง dependencies
            </p>
            <CodeBlock
              code={`RUN npm install\n# หรือ\nRUN apt-get update && apt-get install -y curl`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* EXPOSE */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">EXPOSE</Badge>
              <span className="text-sm text-muted-foreground">ระบุ port ที่ใช้</span>
            </div>
            <p className="text-sm text-muted-foreground">
              บอก Docker ว่า container จะใช้ port ไหน (เป็นเพียงข้อมูล ไม่ได้เปิด port จริง)
            </p>
            <CodeBlock
              code="EXPOSE 3000"
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* CMD */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">CMD</Badge>
              <span className="text-sm text-muted-foreground">คำสั่งเริ่มต้นเมื่อรัน container</span>
            </div>
            <p className="text-sm text-muted-foreground">
              คำสั่งที่จะรันเมื่อ start container (มีได้แค่ CMD เดียวใน Dockerfile)
            </p>
            <CodeBlock
              code={`CMD ["npm", "start"]\n# หรือ\nCMD ["python", "app.py"]`}
              language="dockerfile"
            />
          </div>

          <Separator />

          {/* ENV */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">ENV</Badge>
              <span className="text-sm text-muted-foreground">กำหนด environment variables</span>
            </div>
            <p className="text-sm text-muted-foreground">
              ตั้งค่า environment variables ใน container
            </p>
            <CodeBlock
              code={`ENV NODE_ENV=production\nENV PORT=3000`}
              language="dockerfile"
            />
          </div>
        </CardContent>
      </Card>

      {/* Complete Example */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ตัวอย่าง Dockerfile สำหรับ Node.js App</CardTitle>
          <CardDescription>
            Dockerfile ที่สมบูรณ์พร้อมคำอธิบาย
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            code={`# ใช้ Node.js 18 alpine (เบา) เป็น base image
FROM node:18-alpine

# กำหนด working directory
WORKDIR /app

# คัดลอก package.json และ package-lock.json
COPY package*.json ./

# ติดตั้ง dependencies
RUN npm ci --only=production

# คัดลอก source code ทั้งหมด
COPY . .

# Build application (ถ้ามี)
RUN npm run build

# กำหนด environment variable
ENV NODE_ENV=production
ENV PORT=3000

# บอกว่าใช้ port 3000
EXPOSE 3000

# สร้าง user ที่ไม่ใช่ root (security best practice)
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001
USER nodejs

# คำสั่งที่จะรันเมื่อ start container
CMD ["node", "dist/index.js"]`}
            language="dockerfile"
            filename="Dockerfile"
            showLineNumbers
          />
        </CardContent>
      </Card>

      {/* Build and Run */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Build และ Run Image</CardTitle>
          <CardDescription>
            วิธีใช้ Dockerfile เพื่อสร้างและรัน container
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold">
              <Settings className="h-4 w-4 text-primary" />
              <span>1. Build Image จาก Dockerfile</span>
            </div>
            <CodeBlock
              code="docker build -t my-app:1.0 ."
              language="bash"
            />
            <p className="text-sm text-muted-foreground">
              <code className="text-xs bg-muted px-1 py-0.5 rounded">-t</code> = tag (ชื่อและ version ของ image)<br />
              <code className="text-xs bg-muted px-1 py-0.5 rounded">.</code> = build context (directory ที่มี Dockerfile)
            </p>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold">
              <Play className="h-4 w-4 text-primary" />
              <span>2. Run Container จาก Image</span>
            </div>
            <CodeBlock
              code="docker run -d -p 3000:3000 --name my-app-container my-app:1.0"
              language="bash"
            />
            <p className="text-sm text-muted-foreground">
              <code className="text-xs bg-muted px-1 py-0.5 rounded">-d</code> = detached mode (รันใน background)<br />
              <code className="text-xs bg-muted px-1 py-0.5 rounded">-p 3000:3000</code> = map port 3000 ของ host ไปที่ port 3000 ของ container<br />
              <code className="text-xs bg-muted px-1 py-0.5 rounded">--name</code> = ตั้งชื่อ container
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Best Practices */}
      <Card>
        <CardHeader>
          <CardTitle>Best Practices สำหรับ Dockerfile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ .dockerignore</h3>
                <p className="text-sm text-muted-foreground">
                  สร้างไฟล์ .dockerignore เพื่อไม่ให้ copy ไฟล์ที่ไม่จำเป็น เช่น node_modules, .git
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ Multi-stage Build</h3>
                <p className="text-sm text-muted-foreground">
                  แยก build stage และ runtime stage เพื่อลดขนาด image
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">เรียง layers ที่เปลี่ยนบ่อยไว้ท้ายสุด</h3>
                <p className="text-sm text-muted-foreground">
                  ใส่คำสั่งที่เปลี่ยนบ่อย (เช่น COPY source code) ไว้ท้ายสุด เพื่อใช้ประโยชน์จาก cache
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ใช้ official images</h3>
                <p className="text-sm text-muted-foreground">
                  ใช้ official images จาก Docker Hub เพื่อความปลอดภัยและได้รับการ update
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">ไม่ run เป็น root user</h3>
                <p className="text-sm text-muted-foreground">
                  สร้าง user ใหม่และใช้ USER instruction เพื่อความปลอดภัย
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
