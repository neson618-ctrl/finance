import { DashboardLayout } from "@/components/dashboard-layout"
import { AppHeader } from "@/components/app-header"
import { HabitOverview } from "@/components/habits/habit-overview"
import { HabitGrid } from "@/components/habits/habit-grid"
import { HabitStreak } from "@/components/habits/habit-streak"
import { HabitStats } from "@/components/habits/habit-stats"

export default function HabitsPage() {
  return (
    <DashboardLayout>
      <AppHeader 
        title="Habit Tracker" 
        subtitle="Build consistency and track your daily habits" 
      />
      <div className="p-6 space-y-6">
        {/* Habit Overview Stats */}
        <HabitOverview />

        {/* Weekly Habit Grid */}
        <HabitGrid />

        {/* Streaks and Stats */}
        <div className="grid gap-6 lg:grid-cols-2">
          <HabitStreak />
          <HabitStats />
        </div>
      </div>
    </DashboardLayout>
  )
}
