import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award, BookOpen, Heart, Target, Users, Lightbulb, TrendingUp } from "lucide-react"

export default function SobrePage() {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Formação Acadêmica",
      description:
        "Graduação em Psicologia e especialização em Terapia Cognitivo-Comportamental por instituições reconhecidas.",
    },
    {
      icon: Award,
      title: "Experiência Clínica",
      description: "Anos de experiência no atendimento de adolescentes e adultos com diversas demandas psicológicas.",
    },
    {
      icon: BookOpen,
      title: "Atualização Contínua",
      description: "Participação regular em cursos, workshops e congressos para oferecer o melhor atendimento.",
    },
    {
      icon: Heart,
      title: "Abordagem Humanizada",
      description: "Atendimento acolhedor e empático, respeitando a singularidade de cada pessoa.",
    },
  ]

  const methodology = [
    {
      icon: Target,
      title: "Avaliação Inicial",
      description:
        "Compreensão profunda das suas necessidades, histórico e objetivos terapêuticos através de escuta atenta.",
    },
    {
      icon: Lightbulb,
      title: "Planejamento Personalizado",
      description: "Desenvolvimento de estratégias específicas baseadas na TCC, adaptadas à sua realidade e demandas.",
    },
    {
      icon: Users,
      title: "Trabalho Colaborativo",
      description: "Você é parte ativa do processo. Trabalhamos juntos para alcançar mudanças significativas.",
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento e Evolução",
      description: "Monitoramento contínuo dos progressos e ajustes na abordagem para garantir resultados efetivos.",
    },
  ]

  const testimonials = [
    {
      text: "A terapia me ajudou a entender padrões de pensamento que me limitavam há anos. Hoje me sinto mais confiante e preparado para enfrentar desafios.",
      role: "Paciente adulto",
    },
    {
      text: "Encontrei um espaço seguro para falar sobre minhas ansiedades. As técnicas que aprendi fazem parte do meu dia a dia e me ajudam muito.",
      role: "Adolescente",
    },
    {
      text: "O atendimento online foi uma surpresa positiva. A comodidade de fazer terapia de casa sem perder a qualidade foi essencial para minha rotina.",
      role: "Paciente online",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre o Atendimento</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Conheça mais sobre a abordagem terapêutica e o compromisso com seu bem-estar
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <ScrollReveal>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-secondary/30 to-accent/30 overflow-hidden">
                  <img
                    src="/"
                    alt="Psicólogo no consultório"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <h2 className="text-3xl font-bold mb-6">Uma Abordagem Baseada em Evidências</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A Terapia Cognitivo-Comportamental (TCC) é uma abordagem cientificamente comprovada que tem ajudado
                    milhões de pessoas em todo o mundo a superar desafios emocionais e desenvolver habilidades para uma
                    vida mais plena.
                  </p>
                  <p>
                    Com foco na relação entre pensamentos, emoções e comportamentos, a TCC oferece ferramentas práticas
                    para que você possa compreender e modificar padrões que causam sofrimento, promovendo mudanças
                    duradouras.
                  </p>
                  <p>
                    O atendimento é personalizado, respeitando suas necessidades individuais e trabalhando em conjunto
                    para alcançar seus objetivos terapêuticos.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Qualifications Grid */}
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-12">Qualificações e Diferenciais</h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {qualifications.map((qual, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <qual.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{qual.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{qual.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-4">Como Funciona o Processo Terapêutico</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
              Uma abordagem estruturada e colaborativa para alcançar seus objetivos
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {methodology.map((method, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <method.icon className="w-6 h-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{method.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{method.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <Card>
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-6 text-center">Missão e Valores</h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Missão:</strong> Proporcionar um espaço seguro e acolhedor onde
                    cada pessoa possa se conhecer melhor, desenvolver suas potencialidades e alcançar uma vida mais
                    equilibrada e satisfatória.
                  </p>
                  <p>
                    <strong className="text-foreground">Valores:</strong> Ética profissional, respeito à singularidade
                    de cada indivíduo, compromisso com a atualização científica e prática baseada em evidências.
                  </p>
                  <p>
                    O sigilo e a confidencialidade são pilares fundamentais do atendimento psicológico, garantindo que
                    você possa se expressar livremente em um ambiente de total confiança.
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-4">O Que Dizem Sobre a Terapia</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
              Experiências compartilhadas de forma anônima respeitando o sigilo profissional
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 text-4xl text-primary/20">"</div>
                    <p className="text-muted-foreground leading-relaxed mb-4 italic">{testimonial.text}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-primary" />
                      </div>
                      <span>{testimonial.role}</span>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
