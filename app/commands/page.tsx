import { Terminal, Play, Square, Trash2, Download, List, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";

export default function CommandsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Terminal className="h-3 w-3 mr-1" />
          Docker Commands
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          คำสั่ง Docker พื้นฐาน
        </h1>
        <p className="text-xl text-muted-foreground">
          คำสั่งที่ใช้บ่อยและจำเป็นต้องรู้สำหรับการทำงานกับ Docker
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="container" className="mb-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="container">Container</TabsTrigger>
          <TabsTrigger value="image">Image</TabsTrigger>
          <TabsTrigger value="other">อื่นๆ</TabsTrigger>
        </TabsList>

        {/* Container Commands */}
        <TabsContent value="container" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                คำสั่งจัดการ Container
              </CardTitle>
              <CardDescription>
                คำสั่งสำหรับสร้าง รัน และจัดการ containers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* docker run */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker run</Badge>
                  <span className="text-sm text-muted-foreground">สร้างและรัน container ใหม่</span>
                </div>
                <CodeBlock
                  code={`# รัน container แบบ interactive
docker run -it ubuntu bash

# รัน container ใน background
docker run -d nginx

# รัน container พร้อม map port
docker run -d -p 8080:80 nginx

# รัน container พร้อมตั้งชื่อ
docker run -d --name my-nginx nginx

# รัน container พร้อม environment variables
docker run -d -e NODE_ENV=production my-app

# รัน container พร้อม volume
docker run -d -v my-data:/data nginx`}
                  language="bash"
                />
              </div>

              {/* docker ps */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker ps</Badge>
                  <span className="text-sm text-muted-foreground">ดูรายการ containers</span>
                </div>
                <CodeBlock
                  code={`# ดู containers ที่กำลังทำงาน
docker ps

# ดู containers ทั้งหมด (รวมที่หยุดแล้ว)
docker ps -a

# ดูเฉพาะ container IDs
docker ps -q`}
                  language="bash"
                />
              </div>

              {/* docker stop/start */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker stop/start</Badge>
                  <span className="text-sm text-muted-foreground">หยุดและเริ่ม container</span>
                </div>
                <CodeBlock
                  code={`# หยุด container
docker stop my-nginx

# เริ่ม container ที่หยุดไว้
docker start my-nginx

# รีสตาร์ท container
docker restart my-nginx`}
                  language="bash"
                />
              </div>

              {/* docker rm */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker rm</Badge>
                  <span className="text-sm text-muted-foreground">ลบ container</span>
                </div>
                <CodeBlock
                  code={`# ลบ container (ต้องหยุดก่อน)
docker rm my-nginx

# ลบ container แบบบังคับ
docker rm -f my-nginx

# ลบ containers ทั้งหมดที่หยุดแล้ว
docker container prune`}
                  language="bash"
                />
              </div>

              {/* docker exec */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker exec</Badge>
                  <span className="text-sm text-muted-foreground">รันคำสั่งใน container ที่กำลังทำงาน</span>
                </div>
                <CodeBlock
                  code={`# เข้าไปใน container ด้วย bash
docker exec -it my-nginx bash

# รันคำสั่งใน container
docker exec my-nginx ls /app

# รันคำสั่งแบบ interactive
docker exec -it my-app npm run test`}
                  language="bash"
                />
              </div>

              {/* docker logs */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker logs</Badge>
                  <span className="text-sm text-muted-foreground">ดู logs ของ container</span>
                </div>
                <CodeBlock
                  code={`# ดู logs
docker logs my-nginx

# ดู logs แบบ real-time
docker logs -f my-nginx

# ดู logs 100 บรรทัดล่าสุด
docker logs --tail 100 my-nginx`}
                  language="bash"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Image Commands */}
        <TabsContent value="image" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5 text-primary" />
                คำสั่งจัดการ Image
              </CardTitle>
              <CardDescription>
                คำสั่งสำหรับ download, build, และจัดการ images
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* docker pull */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker pull</Badge>
                  <span className="text-sm text-muted-foreground">ดาวน์โหลด image</span>
                </div>
                <CodeBlock
                  code={`# ดาวน์โหลด image เวอร์ชันล่าสุด
docker pull nginx

# ดาวน์โหลด image เวอร์ชันเฉพาะ
docker pull nginx:1.25

# ดาวน์โหลด image จาก registry อื่น
docker pull gcr.io/my-project/my-image`}
                  language="bash"
                />
              </div>

              {/* docker build */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker build</Badge>
                  <span className="text-sm text-muted-foreground">สร้าง image จาก Dockerfile</span>
                </div>
                <CodeBlock
                  code={`# build image
docker build -t my-app:1.0 .

# build โดยระบุ Dockerfile
docker build -t my-app:1.0 -f Dockerfile.prod .

# build โดยไม่ใช้ cache
docker build --no-cache -t my-app:1.0 .

# build พร้อม build arguments
docker build --build-arg NODE_ENV=production -t my-app:1.0 .`}
                  language="bash"
                />
              </div>

              {/* docker images */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker images</Badge>
                  <span className="text-sm text-muted-foreground">ดูรายการ images</span>
                </div>
                <CodeBlock
                  code={`# ดู images ทั้งหมด
docker images

# ดูเฉพาะ image IDs
docker images -q

# ดู images พร้อมขนาด
docker images --format "table {{.Repository}}\\t{{.Tag}}\\t{{.Size}}"`}
                  language="bash"
                />
              </div>

              {/* docker rmi */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker rmi</Badge>
                  <span className="text-sm text-muted-foreground">ลบ image</span>
                </div>
                <CodeBlock
                  code={`# ลบ image
docker rmi nginx

# ลบ image แบบบังคับ
docker rmi -f nginx

# ลบ images ที่ไม่ได้ใช้งาน
docker image prune

# ลบ images ทั้งหมดที่ไม่ได้ใช้
docker image prune -a`}
                  language="bash"
                />
              </div>

              {/* docker tag */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker tag</Badge>
                  <span className="text-sm text-muted-foreground">ตั้ง tag ให้ image</span>
                </div>
                <CodeBlock
                  code={`# สร้าง tag ใหม่
docker tag my-app:1.0 my-app:latest

# tag สำหรับ push ไป registry
docker tag my-app:1.0 myregistry.com/my-app:1.0`}
                  language="bash"
                />
              </div>

              {/* docker push */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker push</Badge>
                  <span className="text-sm text-muted-foreground">อัพโหลด image ไป registry</span>
                </div>
                <CodeBlock
                  code={`# push image ไป Docker Hub
docker push myusername/my-app:1.0

# push image ไป private registry
docker push myregistry.com/my-app:1.0`}
                  language="bash"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Other Commands */}
        <TabsContent value="other" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                คำสั่งอื่นๆ ที่มีประโยชน์
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* docker inspect */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker inspect</Badge>
                  <span className="text-sm text-muted-foreground">ดูรายละเอียดของ container/image</span>
                </div>
                <CodeBlock
                  code={`# ดูรายละเอียด container
docker inspect my-nginx

# ดูเฉพาะ IP address
docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' my-nginx`}
                  language="bash"
                />
              </div>

              {/* docker stats */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker stats</Badge>
                  <span className="text-sm text-muted-foreground">ดูการใช้ resources</span>
                </div>
                <CodeBlock
                  code={`# ดูการใช้ resources แบบ real-time
docker stats

# ดูเฉพาะ container เดียว
docker stats my-nginx`}
                  language="bash"
                />
              </div>

              {/* docker system */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker system</Badge>
                  <span className="text-sm text-muted-foreground">จัดการ Docker system</span>
                </div>
                <CodeBlock
                  code={`# ดูการใช้พื้นที่
docker system df

# ลบทุกอย่างที่ไม่ได้ใช้
docker system prune

# ลบทุกอย่างรวม volumes
docker system prune -a --volumes`}
                  language="bash"
                />
              </div>

              {/* docker network */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker network</Badge>
                  <span className="text-sm text-muted-foreground">จัดการ networks</span>
                </div>
                <CodeBlock
                  code={`# ดูรายการ networks
docker network ls

# สร้าง network
docker network create my-network

# เชื่อม container เข้า network
docker network connect my-network my-nginx`}
                  language="bash"
                />
              </div>

              {/* docker volume */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge>docker volume</Badge>
                  <span className="text-sm text-muted-foreground">จัดการ volumes</span>
                </div>
                <CodeBlock
                  code={`# ดูรายการ volumes
docker volume ls

# สร้าง volume
docker volume create my-data

# ดูรายละเอียด volume
docker volume inspect my-data

# ลบ volume
docker volume rm my-data`}
                  language="bash"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Reference</CardTitle>
          <CardDescription>
            คำสั่งที่ใช้บ่อยที่สุด
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold">Container Lifecycle</h4>
              <code className="block bg-muted p-2 rounded text-xs">docker run -d nginx</code>
              <code className="block bg-muted p-2 rounded text-xs">docker stop &lt;container&gt;</code>
              <code className="block bg-muted p-2 rounded text-xs">docker start &lt;container&gt;</code>
              <code className="block bg-muted p-2 rounded text-xs">docker rm &lt;container&gt;</code>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Image Management</h4>
              <code className="block bg-muted p-2 rounded text-xs">docker pull nginx</code>
              <code className="block bg-muted p-2 rounded text-xs">docker build -t app .</code>
              <code className="block bg-muted p-2 rounded text-xs">docker images</code>
              <code className="block bg-muted p-2 rounded text-xs">docker rmi &lt;image&gt;</code>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Debugging</h4>
              <code className="block bg-muted p-2 rounded text-xs">docker logs &lt;container&gt;</code>
              <code className="block bg-muted p-2 rounded text-xs">docker exec -it &lt;container&gt; bash</code>
              <code className="block bg-muted p-2 rounded text-xs">docker inspect &lt;container&gt;</code>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Cleanup</h4>
              <code className="block bg-muted p-2 rounded text-xs">docker container prune</code>
              <code className="block bg-muted p-2 rounded text-xs">docker image prune</code>
              <code className="block bg-muted p-2 rounded text-xs">docker system prune -a</code>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
