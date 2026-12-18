import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

interface DecadeGross {
  decade: string;
  sum_total_gross: string;
}

export async function GET() {
  try {
    const data = await executeQuery<DecadeGross>(
      `SELECT CONCAT(FLOOR(YEAR(release_date) / 10) * 10, 's') AS decade,
              SUM(total_gross) AS sum_total_gross
       FROM \`topopening\`
       GROUP BY decade
       ORDER BY decade ASC;`
    );
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph03 data' }, { status: 500 });
  }
}