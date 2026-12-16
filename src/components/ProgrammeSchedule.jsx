import React from 'react';
import { Clock, CalendarDays } from 'lucide-react';
import { PROGRAMME_SCHEDULES } from '../data/schedules';

export default function ProgrammeSchedule() {
  return (
    <div className="rounded-[30px] bg-[#FFFEFA] border-2 border-[#E5DBCC] overflow-hidden shadow-sm">
      <div className="px-6 py-4 bg-[#EAF4DA] border-b border-[#C6DDB0] flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#294A37] m-0 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-[#426B50]" aria-hidden="true" />
          Illustrative Programme Schedule
        </h3>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#426B50]">
          Fictional Sample Timings
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E5DBCC] bg-[#FFF9EF] text-xs font-extrabold uppercase tracking-wider text-[#6F625A]">
              <th className="py-3.5 px-5">Programme</th>
              <th className="py-3.5 px-5">Illustrative Age</th>
              <th className="py-3.5 px-5">Sample Days</th>
              <th className="py-3.5 px-5">Sample Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F8F1E4] text-sm sm:text-[15px]">
            {PROGRAMME_SCHEDULES.map((row) => (
              <tr key={row.programme} className="hover:bg-[#FFF9EF]/70 transition-colors">
                <td className="py-3.5 px-5 font-bold text-[#294A37]">{row.programme}</td>
                <td className="py-3.5 px-5 text-[#6F625A] font-semibold">{row.tag}</td>
                <td className="py-3.5 px-5 text-[#483A33]">{row.days}</td>
                <td className="py-3.5 px-5 font-bold text-[#426B50]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {row.time}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
