import { DashboardLayout } from "@/components/dashboard-layout"
import { AppHeader } from "@/components/app-header"
import { IncomeTracker } from "@/components/finance/income-tracker"
import { ExpenseTracker } from "@/components/finance/expense-tracker"
import { PaymentTrackers } from "@/components/finance/payment-trackers"
import { MonthlyCashFlow } from "@/components/finance/monthly-cash-flow"

export default function FinancePage() {
  return (
    <DashboardLayout>
      <AppHeader
        title="Finance Tracker"
        subtitle="Track your income, expenses, and payment plans"
      />
      <div className="p-8 space-y-8">
        {/* Income and Expense Trackers */}
        <div className="grid gap-6 lg:grid-cols-2">
          <IncomeTracker />
          <ExpenseTracker />
        </div>

        {/* Payment Plan Trackers */}
        <PaymentTrackers />

        {/* Monthly Cash Flow Chart */}
        <MonthlyCashFlow />
      </div>
    </DashboardLayout>
  )
}
