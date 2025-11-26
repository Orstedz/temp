"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Layout } from "@/components/layout/Layout"
import { FileText, Layers, Users, Shield } from "lucide-react"
import { categoryService } from "@/services/categories"
import { postService } from "@/services/posts"
import { userService } from "@/services/users"
import { roleService } from "@/services/roles"

interface StatCard {
  title: string
  value: number
  icon: React.ReactNode
  color: string
}

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    posts: 0,
    categories: 0,
    users: 0,
    roles: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [postsRes, categoriesRes, usersRes, rolesRes] = await Promise.all([
        postService.getAll(),
        categoryService.getAll(),
        userService.getAll(),
        roleService.getAll(),
      ])

      setStats({
        posts: postsRes.data?.data?.length || 0,
        categories: categoriesRes.data?.data?.length || 0,
        users: usersRes.data?.data?.length || 0,
        roles: rolesRes.data?.data?.length || 0,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const statCards: StatCard[] = [
    {
      title: "Total Posts",
      value: stats.posts,
      icon: <FileText size={24} />,
      color: "text-accent",
    },
    {
      title: "Categories",
      value: stats.categories,
      icon: <Layers size={24} />,
      color: "text-success",
    },
    {
      title: "Users",
      value: stats.users,
      icon: <Users size={24} />,
      color: "text-warning",
    },
    {
      title: "Roles",
      value: stats.roles,
      icon: <Shield size={24} />,
      color: "text-danger",
    },
  ]

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome to Dashboard</h1>
          <p className="text-text-secondary mt-1">Track your blog statistics and content</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">Loading statistics...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-bg-secondary border border-bg-tertiary rounded-lg p-6 hover:border-accent transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-text-secondary text-sm mb-2">{card.title}</p>
                    <p className="text-4xl font-bold text-text-primary">{card.value}</p>
                  </div>
                  <div className={`${card.color}`}>{card.icon}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-bg-secondary border border-bg-tertiary rounded-lg p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h2>
          <p className="text-text-secondary">No recent activity to display</p>
        </div>
      </div>
    </Layout>
  )
}
