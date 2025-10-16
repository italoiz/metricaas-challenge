import { IconChevronUpRight } from "./IconChevronUpRight";

export function Summary() {
  return (
    <div className="w-full bg-white p-6 rounded-2xl">
      <div className="grid grid-cols-4 gap-6">
        <div className="flex flex-col">
          <div className="text-sm text-[#344054] font-medium mb-1 text-center">Atual</div>
          <div className="text-2xl font-bold text-[#101828] mb-1 text-center">R$80.841</div>
        </div>

        <div className="flex flex-col">
          <div className="text-sm text-[#344054] font-medium mb-1 text-center">No início do Mês</div>
          <div className="inline-flex items-center gap-2">
            <div className="text-2xl font-bold text-[#101828] mb-1 text-center">R$80.841</div>
            <div className="text-sm text-[#344054] flex items-center gap-1 border border-[#D0D5DD] rounded-sm px-1.5 py-0.5">
              <IconChevronUpRight />
              <span>23,7%</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-sm text-[#344054] font-medium mb-1 text-center">No início do Mês</div>
          <div className="inline-flex items-center gap-2">
            <div className="text-2xl font-bold text-[#101828] mb-1 text-center">R$80.841</div>
            <div className="text-sm text-[#344054] flex items-center gap-1 border border-[#D0D5DD] rounded-sm px-1.5 py-0.5">
              <IconChevronUpRight />
              <span>23,7%</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-sm text-[#344054] font-medium mb-1 text-center">No início do Mês</div>
          <div className="inline-flex items-center gap-2">
            <div className="text-2xl font-bold text-[#101828] mb-1 text-center">R$80.841</div>
            <div className="text-sm text-[#344054] flex items-center gap-1 border border-[#D0D5DD] rounded-sm px-1.5 py-0.5">
              <IconChevronUpRight />
              <span>23,7%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}