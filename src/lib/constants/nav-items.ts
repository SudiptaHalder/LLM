import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Award,
  MessageSquare,
  User,
  Settings,
  Users,
  DollarSign,
  BarChart,
  FileText,
  PlayCircle,
  HelpCircle,
  LogOut,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
  label?: string
  roles?: ('STUDENT' | 'INSTRUCTOR' | 'ADMIN')[]
  children?: NavItem[]
}

export const navItems: NavItem[] = [
  // Student items
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['STUDENT', 'INSTRUCTOR', 'ADMIN'],
  },
  {
    title: 'My Courses',
    href: '/dashboard/courses',
    icon: BookOpen,
    roles: ['STUDENT'],
  },
  {
    title: 'Continue Learning',
    href: '/dashboard/learning',
    icon: PlayCircle,
    roles: ['STUDENT'],
  },
  {
    title: 'Certificates',
    href: '/dashboard/certificates',
    icon: Award,
    roles: ['STUDENT'],
  },
  {
    title: 'AI Tutor',
    href: '/dashboard/ai-tutor',
    icon: MessageSquare,
    roles: ['STUDENT'],
  },
  
  // Instructor items
  {
    title: 'Instructor Dashboard',
    href: '/instructor',
    icon: LayoutDashboard,
    roles: ['INSTRUCTOR'],
  },
  {
    title: 'My Courses',
    href: '/instructor/courses',
    icon: BookOpen,
    roles: ['INSTRUCTOR'],
  },
  {
    title: 'Create Course',
    href: '/instructor/courses/new',
    icon: FileText,
    roles: ['INSTRUCTOR'],
  },
  {
    title: 'Students',
    href: '/instructor/students',
    icon: Users,
    roles: ['INSTRUCTOR'],
  },
  {
    title: 'Analytics',
    href: '/instructor/analytics',
    icon: BarChart,
    roles: ['INSTRUCTOR'],
  },
  {
    title: 'Revenue',
    href: '/instructor/revenue',
    icon: DollarSign,
    roles: ['INSTRUCTOR'],
  },
  
  // Admin items
  {
    title: 'Admin Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    roles: ['ADMIN'],
  },
  {
    title: 'Users',
    href: '/admin/users',
    icon: Users,
    roles: ['ADMIN'],
  },
  {
    title: 'Courses',
    href: '/admin/courses',
    icon: BookOpen,
    roles: ['ADMIN'],
  },
  {
    title: 'Instructors',
    href: '/admin/instructors',
    icon: GraduationCap,
    roles: ['ADMIN'],
  },
  {
    title: 'Payments',
    href: '/admin/payments',
    icon: DollarSign,
    roles: ['ADMIN'],
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: BarChart,
    roles: ['ADMIN'],
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: Settings,
    roles: ['ADMIN'],
  },
  
  // Common items
  {
    title: 'Profile',
    href: '/profile',
    icon: User,
    roles: ['STUDENT', 'INSTRUCTOR', 'ADMIN'],
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['STUDENT', 'INSTRUCTOR'],
  },
  {
    title: 'Help',
    href: '/help',
    icon: HelpCircle,
    roles: ['STUDENT', 'INSTRUCTOR', 'ADMIN'],
  },
]
