import { Layers, Container, HardDrive, Package, FileStack, Database } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";

export default function ConceptsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Layers className="h-3 w-3 mr-1" />
          Core Concepts
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          แนวคิดพื้นฐานของ Docker
        </h1>
        <p className="text-xl text-muted-foreground">
          ทำความเข้าใจ Image, Container, และ Volume - แนวคิดสำคัญที่ต้องรู้
        </p>
      </div>

      {/* Tabs for each concept */}
      <Tabs defaultValue="image" className="mb-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="image" className="gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Image</span>
          </TabsTrigger>
          <TabsTrigger value="container" className="gap-2">
            <Container className="h-4 w-4" />
            <span className="hidden sm:inline">Container</span>
          </TabsTrigger>
          <TabsTrigger value="volume" className="gap-2">
            <HardDrive className="h-4 w-4" />
            <span className="hidden sm:inline">Volume</span>
          </TabsTrigger>
        </TabsList>

        {/* Image Tab */}
        <TabsContent value="image" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Package className="h-6 w-6 text-blue-500" />
                </div>
                <CardTitle>Docker Image คืออะไร?</CardTitle>
              </div>
              <CardDescription>
                Template หรือแบบพิมพ์เขียวสำหรับสร้าง Container
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Docker Image</strong> คือ{" "}
                <strong className="text-foreground">template แบบ read-only</strong>{" "}
                ที่ประกอบด้วย code, runtime, libraries, และทุกอย่างที่จำเป็นในการรันแอปพลิเคชัน
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <FileStack className="h-4 w-4 text-primary" />
                  คุณสมบัติของ Image
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Read-only:</strong> ไม่สามารถแก้ไขได้หลังจากสร้างแล้ว</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Layered:</strong> ประกอบด้วยหลาย layers ซ้อนกัน</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Portable:</strong> สามารถแชร์และใช้งานได้ทุกที่</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Versioned:</strong> มี tags สำหรับแยก version</span>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">ตัวอย่างคำสั่งที่เกี่ยวกับ Image</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ดาวน์โหลด Image จาก Docker Hub:</p>
                    <CodeBlock
                      code="docker pull nginx:latest"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ดูรายการ Images ทั้งหมด:</p>
                    <CodeBlock
                      code="docker images"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ลบ Image:</p>
                    <CodeBlock
                      code="docker rmi nginx:latest"
                      language="bash"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Container Tab */}
        <TabsContent value="container" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Container className="h-6 w-6 text-purple-500" />
                </div>
                <CardTitle>Docker Container คืออะไร?</CardTitle>
              </div>
              <CardDescription>
                Instance ที่กำลังทำงานของ Docker Image
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Docker Container</strong> คือ{" "}
                <strong className="text-foreground">instance ที่กำลังทำงาน</strong>{" "}
                ของ Image ซึ่งสามารถเริ่ม หยุด ลบ และย้ายได้
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Container className="h-4 w-4 text-primary" />
                  คุณสมบัติของ Container
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Isolated:</strong> แยกออกจาก host และ containers อื่นๆ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Lightweight:</strong> ใช้ resources น้อย เริ่มทำงานเร็ว</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Writable:</strong> สามารถเขียนข้อมูลได้ (แต่จะหายเมื่อลบ container)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Ephemeral:</strong> ออกแบบให้ลบและสร้างใหม่ได้ง่าย</span>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">ตัวอย่างคำสั่งที่เกี่ยวกับ Container</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">รัน Container จาก Image:</p>
                    <CodeBlock
                      code="docker run -d -p 80:80 --name my-nginx nginx"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ดูรายการ Containers ที่กำลังทำงาน:</p>
                    <CodeBlock
                      code="docker ps"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">หยุดและลบ Container:</p>
                    <CodeBlock
                      code={`docker stop my-nginx\ndocker rm my-nginx`}
                      language="bash"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Image vs Container Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Image vs Container</CardTitle>
              <CardDescription>
                เปรียบเทียบความแตกต่างระหว่าง Image และ Container
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3 p-4 rounded-lg border bg-blue-500/5">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-blue-500" />
                    <h3 className="font-semibold">Image</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>📦 Template/Blueprint</li>
                    <li>🔒 Read-only</li>
                    <li>💾 เก็บไว้ใน disk</li>
                    <li>📋 สามารถสร้าง Container ได้หลายตัว</li>
                    <li>🏗️ สร้างจาก Dockerfile</li>
                  </ul>
                </div>

                <div className="space-y-3 p-4 rounded-lg border bg-purple-500/5">
                  <div className="flex items-center gap-2">
                    <Container className="h-5 w-5 text-purple-500" />
                    <h3 className="font-semibold">Container</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>▶️ Running instance</li>
                    <li>✏️ Read-write</li>
                    <li>⚡ กำลังทำงานใน memory</li>
                    <li>🎯 สร้างจาก Image</li>
                    <li>🔄 สามารถ start/stop/delete ได้</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Volume Tab */}
        <TabsContent value="volume" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <HardDrive className="h-6 w-6 text-orange-500" />
                </div>
                <CardTitle>Docker Volume คืออะไร?</CardTitle>
              </div>
              <CardDescription>
                ที่เก็บข้อมูลถาวรสำหรับ Docker Containers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Docker Volume</strong> คือ{" "}
                <strong className="text-foreground">พื้นที่เก็บข้อมูลถาวร</strong>{" "}
                ที่แยกออกจาก Container ทำให้ข้อมูลไม่หายแม้ Container จะถูกลบ
              </p>

              <div className="bg-muted/50 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Database className="h-4 w-4 text-primary" />
                  ทำไมต้องใช้ Volume?
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Persistence:</strong> ข้อมูลไม่หายเมื่อลบ Container</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Sharing:</strong> แชร์ข้อมูลระหว่าง Containers ได้</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Performance:</strong> เร็วกว่าการเขียนใน Container layer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Backup:</strong> สำรองข้อมูลได้ง่าย</span>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">ประเภทของ Volume</h4>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg border">
                    <h5 className="font-medium mb-2">1. Named Volume</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      Volume ที่มีชื่อ จัดการโดย Docker
                    </p>
                    <CodeBlock
                      code={`docker volume create my-data\ndocker run -v my-data:/app/data nginx`}
                      language="bash"
                    />
                  </div>

                  <div className="p-3 rounded-lg border">
                    <h5 className="font-medium mb-2">2. Bind Mount</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      Mount folder จาก host เข้า Container
                    </p>
                    <CodeBlock
                      code="docker run -v /path/on/host:/app/data nginx"
                      language="bash"
                    />
                  </div>

                  <div className="p-3 rounded-lg border">
                    <h5 className="font-medium mb-2">3. Anonymous Volume</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      Volume ที่ไม่มีชื่อ สร้างอัตโนมัติ
                    </p>
                    <CodeBlock
                      code="docker run -v /app/data nginx"
                      language="bash"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3">คำสั่งจัดการ Volume</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ดูรายการ Volumes:</p>
                    <CodeBlock
                      code="docker volume ls"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ดูรายละเอียด Volume:</p>
                    <CodeBlock
                      code="docker volume inspect my-data"
                      language="bash"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">ลบ Volume:</p>
                    <CodeBlock
                      code="docker volume rm my-data"
                      language="bash"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
        <CardHeader>
          <CardTitle>สรุป</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <Package className="h-4 w-4 text-blue-500" />
                <span>Image</span>
              </div>
              <p className="text-muted-foreground">
                Template สำหรับสร้าง Container (read-only)
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <Container className="h-4 w-4 text-purple-500" />
                <span>Container</span>
              </div>
              <p className="text-muted-foreground">
                Instance ที่กำลังทำงานของ Image (read-write)
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <HardDrive className="h-4 w-4 text-orange-500" />
                <span>Volume</span>
              </div>
              <p className="text-muted-foreground">
                ที่เก็บข้อมูลถาวรแยกจาก Container
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
