'use client';

import clsx from "clsx";

interface TableData {
  dia: string;
  mrr: string;
  novosAssinantes: string;
  expansoes: string;
  reativacoes: string;
  contracoes: string;
  cancelamentos: string;
  movimentacaoTotal: string;
}

interface TableContainerProps {
  data: TableData[];
}

const rows = [
  { label: "Dia", key: "dia" as keyof TableData, fontBold: false, color: "text-[#344054]" },
  { label: "MRR", key: "mrr" as keyof TableData, fontBold: true, color: "text-[#2E90FA]" },
  { label: "Novos Assinantes", key: "novosAssinantes" as keyof TableData, fontBold: true, color: "text-[#12B76A]" },
  { label: "Expansões", key: "expansoes" as keyof TableData, fontBold: true, color: "text-[#12B76A]" },
  { label: "Reativações", key: "reativacoes" as keyof TableData, fontBold: true, color: "text-[#12B76A]" },
  { label: "Contrações", key: "contracoes" as keyof TableData, fontBold: true, color: "text-[#F04438]" },
  { label: "Cancelamentos", key: "cancelamentos" as keyof TableData, fontBold: true, color: "text-[#F04438]" },
  { label: "Movimentação Total", key: "movimentacaoTotal" as keyof TableData, fontBold: true, color: "text-[#12B76A]" }
];

export function TableContainer({ data }: TableContainerProps) {
  const handleMouseEnter = (columnIndex: number) => {
    // Add hover effect to all cells in the column
    const cells = document.querySelectorAll(`[data-column="${columnIndex}"]`);
    cells.forEach(cell => {
      cell.classList.add('bg-gray-100');
    });
  };

  const handleMouseLeave = (columnIndex: number) => {
    // Remove hover effect from all cells in the column
    const cells = document.querySelectorAll(`[data-column="${columnIndex}"]`);
    cells.forEach(cell => {
      cell.classList.remove('bg-gray-100');
    });
  };

  return (
    <div className="w-full bg-white p-6 rounded-2xl inline-flex flex-col">
      {rows.map((row, rowIndex) => (
        <div className="w-full inline-flex flex-row border-b border-[#EAECF0] last:border-b-0" key={row.key}>
          <div className="text-sm font-medium text-left text-[#344054] min-w-40 py-3 pr-4 w-2/12">
            {row.label}
          </div>
          {data.map((d, dataIndex) => (
            <div
              className={clsx("text-sm flex-1 py-3 px-4 text-center transition-colors duration-150 first:pt-4 first:rounded-t-lg", row.color, {
                'font-bold': row.fontBold,
              })}
              key={dataIndex}
              data-column={dataIndex}
              onMouseEnter={() => handleMouseEnter(dataIndex)}
              onMouseLeave={() => handleMouseLeave(dataIndex)}
            >
              {d[row.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
