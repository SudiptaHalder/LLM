import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/auth-options'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Brain, 
  CircuitBoard, 
  Sparkles, 
  Zap, 
  GraduationCap, 
  Code2,
  Cpu,
  Network,
  BarChart3,
  Clock,
  Trophy
} from 'lucide-react'

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  if (session.user?.role !== 'STUDENT') {
    redirect('/')
  }

  return (
    <div className="space-y-8">
      {/* Hero Section with AI-themed gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6D28D9] via-[#4F46E5] to-[#0891B2] p-8 text-white">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, {session.user?.name}
            </h1>
            <p className="mt-2 text-white/80 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Continue your AI journey. 3 new lessons available.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
              <Brain className="h-5 w-5" />
              <span className="text-sm font-medium">Neural Learning Active</span>
            </div>
          </div>
        </div>
        {/* Animated dots */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="group relative overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Neural Pathways</CardTitle>
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <CircuitBoard className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Active courses
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-2 border-transparent hover:border-secondary/20 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Training Hours</CardTitle>
            <div className="rounded-lg bg-secondary/10 p-2 text-secondary">
              <Cpu className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              +12 this week
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-2 border-transparent hover:border-accent/20 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <div className="rounded-lg bg-accent/10 p-2 text-accent">
              <Trophy className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-yellow-500" />
              4 certificates
            </p>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden border-2 border-transparent hover:border-[#0891B2]/20 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Accuracy</CardTitle>
            <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-500">
              <BarChart3 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
              Above average
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Continue Learning Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Continue Neural Training
          </h2>
          <button className="text-sm text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
            View all <span className="text-xs">→</span>
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Deep Learning Fundamentals", progress: 75, module: "Module 4: Neural Networks", color: "from-[#6D28D9] to-[#4F46E5]" },
            { title: "Transformers Architecture", progress: 45, module: "Module 2: Attention Mechanisms", color: "from-[#4F46E5] to-[#0891B2]" },
            { title: "LLM Fine-tuning", progress: 30, module: "Module 1: Introduction", color: "from-[#0891B2] to-[#6D28D9]" }
          ].map((course, i) => (
            <Card key={i} className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 cursor-pointer border-2 border-transparent hover:border-primary/20">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${course.color}`} />
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-1">
                      <Network className="h-3 w-3" />
                      {course.module}
                    </CardDescription>
                  </div>
                  <div className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                    {course.progress}%
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-500 group-hover:scale-x-105`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Next: Attention is All You Need</span>
                    <span>2h left</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI-Powered Recommendations
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Advanced Prompt Engineering", lessons: 24, hours: 16, icon: Code2 },
            { title: "RLHF Fundamentals", lessons: 18, hours: 12, icon: CircuitBoard },
            { title: "Model Deployment", lessons: 15, hours: 10, icon: Cpu },
            { title: "Ethics in AI", lessons: 12, hours: 8, icon: Brain }
          ].map((course, i) => (
            <Card key={i} className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-base line-clamp-1 group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 text-xs">
                  <span>{course.lessons} lessons</span>
                  <span>•</span>
                  <span>{course.hours} hours</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="h-6 w-6 rounded-full border-2 border-background bg-gradient-to-br from-primary/30 to-secondary/30" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">1.2k+ students</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Learning Path Progress */}
      <Card className="overflow-hidden border-2 border-primary/10 bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            Your Learning Path: AI Engineer Track
          </CardTitle>
          <CardDescription>You're making excellent progress! Keep going.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span>Overall completion</span>
              <span className="font-medium text-primary">68%</span>
            </div>
            <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full" style={{ width: '68%' }} />
            </div>
            <div className="grid grid-cols-4 gap-2 pt-4">
              {['Foundation', 'Core ML', 'Deep Learning', 'LLMs'].map((stage, i) => (
                <div key={i} className="text-center">
                  <div className={`mx-auto mb-2 h-2 w-2 rounded-full ${i < 3 ? 'bg-green-500' : 'bg-muted'}`} />
                  <span className="text-xs text-muted-foreground">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
