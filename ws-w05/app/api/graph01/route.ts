import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

interface YearlyGross {
  release_year: number;
  sum_total_gross: string;
}

export async function GET() {
  try {
    const data = await executeQuery<YearlyGross>(
      `SELECT YEAR(release_date) AS release_year, SUM(total_gross) AS sum_total_gross
       FROM \`topopening\`
       GROUP BY YEAR(release_date)
       ORDER BY YEAR(release_date) ASC;`
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph01 data' }, { status: 500 });
  }
}