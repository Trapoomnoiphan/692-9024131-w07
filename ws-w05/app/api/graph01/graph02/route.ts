import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

interface TopYearGross {
  release_year: number;
  sum_total_gross: string;
}

export async function GET() {
  try {
    const data = await executeQuery<TopYearGross>(
      `SELECT YEAR(release_date) AS release_year, SUM(total_gross) AS sum_total_gross
       FROM \`topopening\`
       GROUP BY YEAR(release_date)
       ORDER BY sum_total_gross DESC
       LIMIT 10;`
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph02 data' }, { status: 500 });
  }
}