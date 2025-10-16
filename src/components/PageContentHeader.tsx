export function PageContentHeader() {
  return (
    <div className="w-full inline-flex justify-between">
      <h2 className="flex-1 text-2xl font-medium">Receita Recorrente Mensal (MRR)</h2>
      <button className="inline-flex flex-row items-center text-sm font-medium text-[#2E90FA] p-2 gap-3 rounded-lg bg-white cursor-pointer shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
        <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.75 7.5H1.25M11 1.5V4.5M5 1.5V4.5M4.85 16.5H11.15C12.4101 16.5 13.0402 16.5 13.5215 16.2548C13.9448 16.0391 14.289 15.6948 14.5048 15.2715C14.75 14.7902 14.75 14.1601 14.75 12.9V6.6C14.75 5.33988 14.75 4.70982 14.5048 4.22852C14.289 3.80516 13.9448 3.46095 13.5215 3.24524C13.0402 3 12.4101 3 11.15 3H4.85C3.58988 3 2.95982 3 2.47852 3.24524C2.05516 3.46095 1.71095 3.80516 1.49524 4.22852C1.25 4.70982 1.25 5.33988 1.25 6.6V12.9C1.25 14.1601 1.25 14.7902 1.49524 15.2715C1.71095 15.6948 2.05516 16.0391 2.47852 16.2548C2.95982 16.5 3.58988 16.5 4.85 16.5Z" stroke="#A4A7AE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span className="text-sm text-[#475467]">01 Set, 2025 a 30 Set, 2025</span>
      </button>
    </div>
  );
}
