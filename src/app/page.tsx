import { Chart } from "@/components/Chart";
import { ContentContainer } from "@/components/ContentContainer";
import { LayoutContainer } from "@/components/LayoutContainer";
import { PageContentHeader } from "@/components/PageContentHeader";
import { SidebarMenu } from "@/components/SidebarMenu";
import { SidebarMenuContainer } from "@/components/SidebarMenuContainer";
import { Summary } from "@/components/Summary";
import { TableContainer } from "@/components/TableContainer";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <LayoutContainer>
      <TopBar />

      <ContentContainer className="flex items-start gap-6">
        <SidebarMenuContainer className="sticky top-6 flex flex-col gap-4">
          <SidebarMenu 
            title="Receita" 
            items={[
              { label: "Receita Recorrente Mensal (MRR)", active: true },
              { label: "Receita Recorrente Anual (ARR)" },
              { label: "Taxa de Crescimento" },
              { label: "Receita Bruta", disabled: true },
              { label: "Taxas", disabled: true },
              { label: "Reembolsos", disabled: true },
              { label: "Receita Líquida", disabled: true }
            ]} 
          />

          <SidebarMenu 
            title="Churn" 
            items={[
              { label: "Churn de Usuários" },
              { label: "Churn de MRR" },
              { label: "Net Churn de MRR" }
            ]} 
          />

          <SidebarMenu 
            title="Cliente" 
            items={[
              { label: "Quantidade de Clientes" },
              { label: "Ticket Médio (ARPA)" },
              { label: "Lifetime Value (LTV)" }
            ]} 
          />

          <SidebarMenu 
            title="Funil de Vendas"
            comingSoon
            borderBottom={false}
            items={[
              { label: "Novas Contas Freemium", disabled: true },
              { label: "Conversão de Planos Freemium", disabled: true },
              { label: "Tempo para Conversão de Freemium", disabled: true },
              { label: "Novos Trials", disabled: true },
              { label: "Conversão de Trials", disabled: true },
              { label: "Tempo para Conversão de Trial", disabled: true }
            ]} 
          />
        </SidebarMenuContainer>

        <div className="w-full inline-flex flex-col gap-6">
          <PageContentHeader />
          <Chart />
          <Summary />
          <TableContainer data={new Array(7).fill('').map(() => ({
              dia: "16 set, 2025",
              mrr: "R$80.841",
              novosAssinantes: "R$2.500",
              expansoes: "R$1.200",
              reativacoes: "R$800",
              contracoes: "R$300",
              cancelamentos: "R$1.500",
              movimentacaoTotal: "R$2.700"
            }))} />
        </div>
      </ContentContainer>
    </LayoutContainer>
  );
}
