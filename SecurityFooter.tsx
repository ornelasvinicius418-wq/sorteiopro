import { Shield, Lock, CheckCircle2, FileText, Users, Award } from 'lucide-react';

export const SecurityFooter = () => {
  return (
    <footer className="bg-white border-t border-border mt-8">
      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* Título */}
        <div className="text-center mb-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">
            Sua Segurança e Confiança são Nossas Prioridades
          </h3>
        </div>

        {/* Grid de informações */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          {/* App Verificado */}
          <div className="flex items-start gap-2 p-2 bg-secondary rounded-lg border border-border/50">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">App Verificado</p>
              <p className="text-muted-foreground text-[10px]">
                Plataforma segura e confiável
              </p>
            </div>
          </div>

          {/* Proteção de Dados */}
          <div className="flex items-start gap-2 p-2 bg-secondary rounded-lg border border-border/50">
            <Lock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">Proteção de Dados</p>
              <p className="text-muted-foreground text-[10px]">
                LGPD e segurança garantida
              </p>
            </div>
          </div>

          {/* Confiança */}
          <div className="flex items-start gap-2 p-2 bg-secondary rounded-lg border border-border/50">
            <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">100% Confiável</p>
              <p className="text-muted-foreground text-[10px]">
                Lives e sorteios transparentes
              </p>
            </div>
          </div>

          {/* Leis do Consumidor */}
          <div className="flex items-start gap-2 p-2 bg-secondary rounded-lg border border-border/50">
            <FileText className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">CDC Protegido</p>
              <p className="text-muted-foreground text-[10px]">
                Respeitamos todas as leis
              </p>
            </div>
          </div>
        </div>

        {/* Informações principais */}
        <div className="space-y-2 pt-2 border-t border-border/30">
          <div className="flex items-center gap-2 text-xs">
            <Users className="w-4 h-4 text-primary" />
            <p className="text-foreground">
              <strong>Suas informações estão seguras conosco</strong> - Utilizamos criptografia de ponta para proteger seus dados pessoais.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Award className="w-4 h-4 text-primary" />
            <p className="text-foreground">
              <strong>Lives e Sorteios Legítimos</strong> - Todos os sorteios são realizados de forma transparente e auditável.
            </p>
          </div>

          <div className="flex items-start gap-2 text-xs">
            <Shield className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-foreground">
              <strong>Conformidade Legal</strong> - Estamos em conformidade com a LGPD (Lei Geral de Proteção de Dados), CDC (Código de Defesa do Consumidor) e todas as regulamentações aplicáveis.
            </p>
          </div>
        </div>

        {/* Texto final */}
        <div className="text-center pt-2 border-t border-border/30">
          <p className="text-[10px] text-muted-foreground">
            © {new Date().getFullYear()} - Todos os direitos reservados. 
            Seus dados são tratados com total confidencialidade e segurança.
          </p>
        </div>
      </div>
    </footer>
  );
};

