import Icon from '@/components/ui/Icon';
import { fees } from '@/data/disclosure';
import { feeClassName, rupees } from '@/lib/fees';

const cell = 'px-3 py-3 sm:px-4';

/** Every class side by side, folded away until asked for. */
export default function FeeTable() {
  return (
    <details className="group mt-6 border-y border-slate-300">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-brand hover:text-accent [&::-webkit-details-marker]:hidden">
        Compare the fees of all classes
        <Icon name="chevron" className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180" />
      </summary>
      <div className="overflow-x-auto pb-6">
        <table className="w-full min-w-[34rem] text-right tabular-nums">
          <thead>
            <tr className="border-b-2 border-brand text-brand">
              <th scope="col" className={`${cell} text-left`}>Class</th>
              <th scope="col" className={cell}>Tuition, each instalment</th>
              <th scope="col" className={cell}>Annual charge</th>
              <th scope="col" className={cell}>Total for the year</th>
            </tr>
          </thead>
          <tbody>
            {fees.map(({ classes, tuition, annual, total }) => (
              <tr key={classes} className="border-b border-slate-200">
                <th scope="row" className={`${cell} text-left font-semibold text-brand`}>{feeClassName(classes)}</th>
                <td className={cell}>{rupees(tuition)}</td>
                <td className={cell}>{rupees(annual)}</td>
                <td className={`${cell} font-semibold text-brand`}>{rupees(total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
