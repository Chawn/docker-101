import { Container, Server, HardDrive, Layers, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";

export default function WhatIsDockerPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="mb-2">
          <Container className="h-3 w-3 mr-1" />
          Docker Basics
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Docker คืออะไร?
        </h1>
        <p className="text-xl text-muted-foreground">
          ทำความรู้จักกับ Docker แพลตฟอร์มที่ช่วยให้การพัฒนาและ Deploy แอปพลิเคชันง่ายขึ้น
        </p>
      </div>

      {/* Introduction */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Docker คืออะไร?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Docker</strong> คือแพลตฟอร์มที่ช่วยให้เราสามารถ{" "}
            <strong className="text-foreground">สร้าง ทดสอบ และ Deploy แอปพลิเคชัน</strong>{" "}
            ได้อย่างรวดเร็วโดยใช้เทคโนโลยีที่เรียกว่า <strong className="text-foreground">Container</strong>
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Container คือหน่วยมาตรฐานของซอฟต์แวร์ที่รวม code และ dependencies ทั้งหมดไว้ด้วยกัน
            ทำให้แอปพลิเคชันสามารถทำงานได้อย่างรวดเร็วและเชื่อถือได้ในสภาพแวดล้อมที่แตกต่างกัน
          </p>
        </CardContent>
      </Card>

      {/* History */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ประวัติของ Docker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-24 font-semibold text-primary">2013</div>
              <div>
                <p className="text-muted-foreground">
                  Docker ถูกเปิดตัวครั้งแรกโดย Solomon Hykes ที่บริษัท dotCloud
                </p>
              </div>
            </div>
            <Separator />
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-24 font-semibold text-primary">2014</div>
              <div>
                <p className="text-muted-foreground">
                  Docker 1.0 ถูกเปิดตัว และกลายเป็นมาตรฐานสำหรับ containerization
                </p>
              </div>
            </div>
            <Separator />
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-24 font-semibold text-primary">ปัจจุบัน</div>
              <div>
                <p className="text-muted-foreground">
                  Docker เป็นเครื่องมือที่ได้รับความนิยมสูงสุดในวงการ DevOps และ Cloud Computing
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Problems Docker Solves */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>ปัญหาที่ Docker ช่วยแก้ไข</CardTitle>
          <CardDescription>
            Docker ถูกสร้างขึ้นมาเพื่อแก้ปัญหาหลายอย่างในการพัฒนาซอฟต์แวร์
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">"It works on my machine"</h3>
                  <p className="text-sm text-muted-foreground">
                    แก้ปัญหาที่โค้ดทำงานบนเครื่อง developer แต่ไม่ทำงานบน production
                    เพราะ Docker รับประกันว่าสภาพแวดล้อมเหมือนกันทุกที่
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">การตั้งค่าที่ซับซ้อน</h3>
                  <p className="text-sm text-muted-foreground">
                    ไม่ต้องติดตั้ง dependencies ซ้ำๆ ทุกครั้ง
                    แค่รัน Container ก็ได้สภาพแวดล้อมที่พร้อมใช้งาน
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">ใช้ทรัพยากรมาก</h3>
                  <p className="text-sm text-muted-foreground">
                    เบากว่า Virtual Machine มาก เพราะใช้ resources ร่วมกับ host OS
                    สามารถรันหลาย Container บนเครื่องเดียว
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Deployment ที่ช้า</h3>
                  <p className="text-sm text-muted-foreground">
                    Deploy ได้เร็วมาก เพราะ Container เริ่มทำงานได้ภายในไม่กี่วินาที
                    เทียบกับ VM ที่ต้องใช้เวลานาน
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Docker vs Virtual Machine */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Docker vs Virtual Machine</CardTitle>
          <CardDescription>
            เปรียบเทียบความแตกต่างระหว่าง Docker Container และ Virtual Machine
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Docker */}
            <div className="space-y-4 p-4 rounded-lg border bg-primary/5">
              <div className="flex items-center gap-2">
                <Container className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-lg">Docker Container</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>ใช้ resources น้อย (MB)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>เริ่มทำงานภายในไม่กี่วินาที</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>แชร์ OS kernel กับ host</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>เหมาะสำหรับ microservices</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Portable และ lightweight</span>
                </li>
              </ul>
            </div>

            {/* VM */}
            <div className="space-y-4 p-4 rounded-lg border">
              <div className="flex items-center gap-2">
                <Server className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold text-lg">Virtual Machine</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>ใช้ resources มาก (GB)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>เริ่มทำงานใช้เวลาหลายนาที</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>มี OS แยกต่างหาก</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>เหมาะสำหรับ isolation สูง</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Heavy และใช้เวลา boot นาน</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Example */}
      <Card>
        <CardHeader>
          <CardTitle>ตัวอย่างการใช้งาน Docker</CardTitle>
          <CardDescription>
            ลองรัน Container แรกของคุณด้วยคำสั่งง่ายๆ
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            คำสั่งนี้จะดาวน์โหลด Image ชื่อ "hello-world" และรันเป็น Container:
          </p>
          <CodeBlock
            code="docker run hello-world"
            language="bash"
            filename="terminal"
          />
          <p className="text-sm text-muted-foreground">
            ผลลัพธ์ที่ได้จะแสดงข้อความยืนยันว่า Docker ทำงานได้ถูกต้อง
            พร้อมคำอธิบายว่าเกิดอะไรขึ้นเบื้องหลัง
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
