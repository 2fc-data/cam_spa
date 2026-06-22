export const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground py-10">
    <div className="container mx-auto px-4 lg:px-8 text-center">
      <p className="font-serif text-lg font-semibold">Dr. Carlos Alberto Marcondes</p>
      <p className="text-sm opacity-80 mt-1">CRM 31723 • Ortopedia e Traumatologia • Clínica Médica</p>
      <p className="text-xs opacity-60 mt-4">© {new Date().getFullYear()} Todos os direitos reservados.</p>
    </div>
  </footer>
);