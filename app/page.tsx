import Link from "next/link";
import { Container, BookOpen, Code, Layers, Terminal, FileCode, Boxes, Lightbulb, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Container,
    title: "Docker คืออะไร",
    description: "ทำความรู้จักกับ Docker และเข้าใจว่าทำไมต้องใช้",
    href: "/what-is-docker",
    color: "text-blue-500",
  },
  {
    icon: Layers,
    title: "แนวคิดพื้นฐาน",
    description: "Image, Container, Volume และแนวคิดสำคัญอื่นๆ",
    href: "/concepts",
    color: "text-purple-500",
  },
  {
    icon: FileCode,
    title: "Dockerfile",
    description: "เรียนรู้การสร้าง Docker Image ด้วย Dockerfile",
    href: "/dockerfile",
    color: "text-green-500",
  },
  {
    icon: Terminal,
    title: "คำสั่งพื้นฐาน",
    description: "คำสั่ง Docker ที่ใช้บ่อยและจำเป็นต้องรู้",
    href: "/commands",
    color: "text-orange-500",
  },
  {
    icon: Boxes,
    title: "Docker Compose",
    description: "จัดการหลาย Container พร้อมกันอย่างง่ายดาย",
    href: "/docker-compose",
    color: "text-cyan-500",
  },
  {
    icon: Code,
    title: "Use Cases",
    description: "ตัวอย่างการใช้งานจริงในหลากหลายสถานการณ์",
    href: "/use-cases",
    color: "text-pink-500",
  },
  {
    icon: Lightbulb,
    title: "Best Practices",
    description: "เทคนิคและแนวทางปฏิบัติที่ดีสำหรับ Docker",
    href: "/best-practices",
    color: "text-yellow-500",
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
        <Badge className="mb-4" variant="secondary">
          <Container className="h-3 w-3 mr-1" />
          Docker Learning Thailand
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent py-6">
          เรียนรู้ Docker
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
          เริ่มต้นเรียนรู้ Docker และ Docker Compose ตั้งแต่พื้นฐานจนถึงการใช้งานจริง
          ด้วยเนื้อหาภาษาไทยที่เข้าใจง่าย
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button asChild size="lg" className="gap-2">
            <Link href="/what-is-docker">
              <BookOpen className="h-5 w-5" />
              เริ่มเรียนรู้
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2">
            <Link href="/use-cases">
              <Code className="h-5 w-5" />
              ดูตัวอย่าง
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Start */}
      <div className="max-w-4xl mx-auto mb-16">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-primary" />
              Quick Start
            </CardTitle>
            <CardDescription>
              ติดตั้ง Docker และเริ่มต้นใช้งานได้ทันที
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">1. ติดตั้ง Docker Desktop</p>
              <p className="text-sm text-muted-foreground">
                ดาวน์โหลดและติดตั้ง Docker Desktop จาก{" "}
                <a
                  href="https://www.docker.com/products/docker-desktop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  docker.com
                </a>
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">2. ทดสอบการติดตั้ง</p>
              <code className="block bg-muted p-3 rounded-md text-sm">
                docker --version
              </code>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">3. รัน Container แรก</p>
              <code className="block bg-muted p-3 rounded-md text-sm">
                docker run hello-world
              </code>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">เนื้อหาการเรียนรู้</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50 hover:-translate-y-1 group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors ${feature.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Why Docker Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <Card>
          <CardHeader>
            <CardTitle>ทำไมต้องเรียนรู้ Docker?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  สภาพแวดล้อมที่สม่ำเสมอ
                </h3>
                <p className="text-sm text-muted-foreground">
                  ทำงานได้เหมือนกันทุกเครื่อง ไม่มีปัญหา "ในเครื่องผมทำงานนะ"
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  ประหยัดทรัพยากร
                </h3>
                <p className="text-sm text-muted-foreground">
                  เบากว่า Virtual Machine มาก ใช้ทรัพยากรน้อยกว่า
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Deploy ง่ายและรวดเร็ว
                </h3>
                <p className="text-sm text-muted-foreground">
                  Deploy application ได้ง่ายและรวดเร็วขึ้น
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  Scalability
                </h3>
                <p className="text-sm text-muted-foreground">
                  ขยายระบบได้ง่าย เพิ่ม-ลด Container ตามต้องการ
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
