import { LineChart01 } from '@/components/line-chart-01';
import { BarChart02 } from '@/components/bar-chart-02';
import { DoughnutChart03 } from '@/components/doughnut-chart-03';

export default function Dashboard() {
  return (
    <main className="p-8 max-w-6xl mx-auto space-y-10">
      <h1 className="text-2xl font-bold">Movie Box Office Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-4 border rounded-lg shadow-sm bg-white">
          <LineChart01 />
        </div>
        <div className="p-4 border rounded-lg shadow-sm bg-white">
          <BarChart02 />
        </div>
        <div className="p-4 border rounded-lg shadow-sm bg-white md:col-span-2 max-w-xl mx-auto w-full">
          <DoughnutChart03 />
        </div>
      </div>
    </main>
  );
}