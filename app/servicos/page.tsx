import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users2, Laptop, MapPin, Clock, Brain, Heart, Smile, Shield, Zap, CheckCircle2 } from "lucide-react"

export default function ServicosPage() {
  const services = [
    {
      icon: Users2,
      title: "Atendimento para Adolescentes",
      description:
        "Suporte especializado para adolescentes em fase de desenvolvimento, auxiliando em questões como ansiedade, depressão, autoestima, dificuldades escolares e relacionamentos.",
      duration: "50 minutos",
    },
    {
      icon: Users2,
      title: "Atendimento para Adultos",
      description:
        "Terapia para adultos lidando com ansiedade, depressão, estresse, transtornos de humor, relacionamentos, autoconhecimento e desenvolvimento pessoal.",
      duration: "50 minutos",
    },
    {
      icon: Laptop,
      title: "Atendimento Online",
      description:
        "Sessões por videochamada com a mesma qualidade do atendimento presencial, oferecendo flexibilidade e comodidade.",
      duration: "50 minutos",
    },
    {
      icon: MapPin,
      title: "Atendimento Presencial",
      description: "Consultas no consultório em ambiente acolhedor, confortável e que garante total privacidade.",
      duration: "50 minutos",
    },
  ]

  const techniques = [
    {
      icon: Brain,
      title: "Reestruturação Cognitiva",
      description: "Identificação e modificação de pensamentos disfuncionais que geram sofrimento emocional.",
    },
    {
      icon: Zap,
      title: "Exposição Gradual",
      description: "Enfrentamento progressivo de situações temidas para redução de ansiedade e fobias.",
    },
    {
      icon: Heart,
      title: "Regulação Emocional",
      description: "Desenvolvimento de habilidades para lidar com emoções intensas de forma saudável.",
    },
    {
      icon: Smile,
      title: "Treinamento de Habilidades",
      description: "Aprendizado de competências sociais, assertividade e resolução de problemas.",
    },
    {
      icon: Shield,
      title: "Mindfulness",
      description: "Práticas de atenção plena para redução de estresse e aumento do bem-estar.",
    },
    {
      icon: CheckCircle2,
      title: "Tarefas Terapêuticas",
      description: "Exercícios práticos entre sessões para consolidar aprendizados e mudanças.",
    },
  ]

  const benefits = [
    "Redução significativa de sintomas de ansiedade e depressão",
    "Desenvolvimento de autoconhecimento e autoestima",
    "Melhora nas relações interpessoais e comunicação",
    "Aprendizado de técnicas práticas para lidar com emoções",
    "Aumento da qualidade de vida e bem-estar geral",
    "Prevenção de recaídas através de ferramentas duradouras",
  ]

  const faqs = [
    {
      question: "Como funciona a primeira consulta?",
      answer:
        "Na primeira consulta, faremos uma avaliação inicial onde você poderá compartilhar suas demandas e expectativas. É um momento para nos conhecermos e estabelecermos os objetivos terapêuticos. Não se preocupe, tudo é feito em um ambiente acolhedor e sem julgamentos.",
    },
    {
      question: "Quanto tempo dura o tratamento?",
      answer:
        "A duração do tratamento varia de acordo com cada caso. A TCC geralmente é uma terapia breve e focada, mas o tempo necessário depende da complexidade das questões trabalhadas e dos seus objetivos pessoais. Isso será discutido e reavaliado ao longo do processo.",
    },
    {
      question: "Com que frequência são as sessões?",
      answer:
        "Geralmente, as sessões são semanais, mas a frequência pode ser ajustada de acordo com suas necessidades e disponibilidade. O importante é manter a regularidade para garantir a continuidade do processo terapêutico.",
    },
    {
      question: "O atendimento online é tão eficaz quanto o presencial?",
      answer:
        "Sim! Estudos mostram que o atendimento online tem a mesma eficácia que o presencial. A vantagem é a flexibilidade de fazer a terapia de qualquer lugar, economizando tempo de deslocamento e se adequando melhor à sua rotina.",
    },
    {
      question: "Como funciona o sigilo profissional?",
      answer:
        "O sigilo profissional é garantido pelo Código de Ética da Psicologia. Tudo o que é compartilhado nas sessões é estritamente confidencial, exceto em situações específicas previstas por lei, como risco iminente de vida.",
    },
    {
      question: "Quais problemas a TCC pode ajudar?",
      answer:
        "A TCC é eficaz no tratamento de ansiedade, depressão, fobias, TOC, transtornos alimentares, insônia, estresse, baixa autoestima, problemas de relacionamento, entre outros. É uma abordagem versátil que pode ser adaptada a diversas demandas.",
    },
    {
      question: "Preciso de encaminhamento médico?",
      answer:
        "Não é necessário encaminhamento médico para iniciar a terapia. Você pode agendar diretamente. Em alguns casos, pode ser benéfico um trabalho conjunto com psiquiatra ou outros profissionais de saúde.",
    },
    {
      question: "Como faço para agendar?",
      answer:
        "Você pode agendar pelo WhatsApp ou através do formulário de contato no site. Responderei o mais breve possível para combinarmos o melhor horário para você.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Serviços Oferecidos</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Atendimento psicológico especializado em Terapia Cognitivo-Comportamental
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration}</span>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-4">Técnicas e Recursos Terapêuticos</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
              Ferramentas baseadas em evidências científicas para promover mudanças efetivas
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techniques.map((technique, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                      <technique.icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <h3 className="font-semibold mb-2">{technique.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{technique.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold mb-6">Benefícios da Terapia Cognitivo-Comportamental</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A TCC é reconhecida internacionalmente por sua eficácia comprovada em pesquisas científicas. Os
                  benefícios vão além da redução de sintomas, promovendo mudanças duradouras na sua vida.
                </p>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-2">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4">Por que escolher a TCC?</h3>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      <strong className="text-foreground">Foco no presente:</strong> Trabalha principalmente com
                      questões atuais, buscando soluções práticas.
                    </p>
                    <p>
                      <strong className="text-foreground">Objetivos claros:</strong> Estabelecemos metas específicas e
                      mensuráveis desde o início.
                    </p>
                    <p>
                      <strong className="text-foreground">Autonomia:</strong> Você aprende ferramentas para se tornar
                      seu próprio terapeuta no futuro.
                    </p>
                    <p>
                      <strong className="text-foreground">Eficácia comprovada:</strong> Milhares de estudos científicos
                      validam a efetividade da abordagem.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
              <p className="text-muted-foreground text-lg text-pretty">
                Tire suas dúvidas sobre o atendimento psicológico
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <Card>
              <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left hover:no-underline">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-2">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Pronto para Iniciar Sua Terapia?</h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto text-pretty">
                  Entre em contato para agendar sua primeira consulta e dar o primeiro passo rumo ao seu bem-estar.
                </p>
                <Button size="lg" asChild>
                  <Link href="/contato">Agendar Consulta</Link>
                </Button>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
