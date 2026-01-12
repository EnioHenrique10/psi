"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import {
  Brain,
  Users,
  Video,
  Heart,
  Shield,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  BookOpen,
  Target,
  Award,
  Lightbulb,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function HomePage() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    email: "",
    tipoAtendimento: "",
    mensagem: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const message = `Olá! Gostaria de agendar uma consulta.%0A%0A*Nome:* ${formData.nome}%0A*Telefone:* ${formData.telefone}%0A*Email:* ${formData.email}%0A*Tipo de Atendimento:* ${formData.tipoAtendimento}%0A*Mensagem:* ${formData.mensagem}`

    const whatsappNumber = "5500000000000"
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (value: string) => {
    setFormData({
      ...formData,
      tipoAtendimento: value,
    })
  }

  const features = [
    {
      icon: Brain,
      title: "Teoria Cognitivo-Comportamental",
      description:
        "Especialização em TCC, uma abordagem cientificamente comprovada para tratamento de diversos transtornos.",
    },
    {
      icon: Users,
      title: "Adolescentes e Adultos",
      description:
        "Atendimento especializado para diferentes faixas etárias, respeitando as particularidades de cada fase.",
    },
    {
      icon: Video,
      title: "Presencial e Online",
      description: "Flexibilidade no atendimento, podendo escolher entre consultas presenciais ou por videochamada.",
    },
  ]

  const benefits = [
    {
      icon: Heart,
      title: "Ambiente Acolhedor",
      description: "Espaço seguro e confortável para você se expressar livremente.",
    },
    {
      icon: Shield,
      title: "Sigilo Profissional",
      description: "Confidencialidade e ética profissional em todos os atendimentos.",
    },
    {
      icon: Calendar,
      title: "Horários Flexíveis",
      description: "Agendamentos que se adaptam à sua rotina.",
    },
  ]

  const faqs = [
    {
      question: "Como funciona a primeira consulta?",
      answer:
        "A primeira consulta é um momento de conhecimento mútuo. Conversaremos sobre o que te trouxe até aqui, suas expectativas e objetivos. Também explicarei como funciona a abordagem da Terapia Cognitivo-Comportamental e tiraremos todas as suas dúvidas.",
    },
    {
      question: "Qual a duração das sessões?",
      answer:
        "Cada sessão tem duração de 50 minutos. A frequência é geralmente semanal, mas pode ser ajustada conforme a necessidade e evolução do tratamento.",
    },
    {
      question: "Como funciona o atendimento online?",
      answer:
        "O atendimento online é feito por videochamada em plataforma segura e confidencial. Você precisará de um local tranquilo, com boa conexão de internet e privacidade para participar das sessões.",
    },
    {
      question: "Quanto tempo dura o tratamento?",
      answer:
        "A duração varia de acordo com cada pessoa e seus objetivos. A TCC é uma abordagem focada em resultados, com tempo geralmente mais breve que outras abordagens, mas cada caso é único e será avaliado individualmente.",
    },
    {
      question: "Aceita convênio médico?",
      answer:
        "O atendimento é particular. Forneço recibos que podem ser utilizados para reembolso junto a alguns convênios. Consulte seu plano de saúde para verificar as condições de reembolso.",
    },
  ]

  const recommendedBooks = [
    {
      title: "A Mente Vencendo o Humor",
      author: "Dennis Greenberger",
      description: "Um guia prático de Terapia Cognitivo-Comportamental para superar ansiedade e depressão.",
      cover: "/book-mind-over-mood.jpg",
    },
    {
      title: "Sentir Bem",
      author: "David D. Burns",
      description: "A nova terapia do humor que revolucionou o tratamento da depressão.",
      cover: "/book-feeling-good.jpg",
    },
    {
      title: "Vencendo a Ansiedade",
      author: "Renato Caminha",
      description: "Técnicas eficazes de TCC para lidar com transtornos de ansiedade.",
      cover: "/book-overcoming-anxiety.jpg",
    },
    {
      title: "O Demônio do Meio-Dia",
      author: "Andrew Solomon",
      description: "Uma análise profunda sobre depressão e suas múltiplas facetas.",
      cover: "/book-noonday-demon.jpg",
    },
  ]

  const expertiseAreas = [
    {
      icon: Target,
      title: "Ansiedade e Pânico",
      description: "Tratamento especializado para transtornos de ansiedade, síndrome do pânico e fobias.",
    },
    {
      icon: Heart,
      title: "Depressão",
      description: "Acompanhamento para superar a depressão e recuperar a qualidade de vida.",
    },
    {
      icon: Brain,
      title: "Estresse e Burnout",
      description: "Gestão do estresse profissional e prevenção do esgotamento mental.",
    },
    {
      icon: Users,
      title: "Relacionamentos",
      description: "Desenvolvimento de habilidades sociais e resolução de conflitos interpessoais.",
    },
    {
      icon: Award,
      title: "Autoestima",
      description: "Fortalecimento da autoconfiança e construção de uma imagem positiva de si mesmo.",
    },
    {
      icon: Lightbulb,
      title: "Autoconhecimento",
      description: "Jornada de descoberta pessoal e desenvolvimento do potencial individual.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-[#BFDDF3]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <div className="inline-block px-4 py-1.5 bg-secondary/50 rounded-full text-sm mb-6">
                  Psicologia Clínica
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance leading-tight">
                  Cuidando da sua <span className="text-primary">saúde mental</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-4 text-pretty leading-relaxed">
                  Esp. Teoria Cognitivo-Comportamental
                </p>
                <p className="text-lg text-muted-foreground mb-4 text-pretty leading-relaxed">
                  Atendimento Presencial e On-line
                </p>
                <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">Adolescentes e Adultos</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild>
                    <a href="#contato">Agendar Consulta</a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="#sobre">Saiba Mais</a>
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="relative flex justify-center">
                <div className="aspect-[3/4] w-3/4 md:w-4/5 rounded-2xl bg-gradient-to-br from-secondary/30 to-accent/30 overflow-hidden shadow-xl">
                  <img
                    src="/"
                    alt="Psicólogo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-20 px-4 scroll-mt-20">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre Mim</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Conheça mais sobre minha formação e experiência profissional
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="aspect-square rounded-2xl bg-muted overflow-hidden">
                <img
                  src="/"
                  alt="Psicólogo trabalhando"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <h3 className="text-2xl font-bold mb-4">Minha Jornada</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Sou psicólogo formado com especialização em Terapia Cognitivo-Comportamental (TCC), uma das abordagens
                  mais eficazes e cientificamente comprovadas da psicologia moderna.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Minha missão é ajudar adolescentes e adultos a superarem seus desafios emocionais, desenvolverem
                  habilidades para lidar com situações difíceis e alcançarem uma vida mais equilibrada e satisfatória.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Acredito em um atendimento humanizado, onde o respeito, a empatia e o sigilo profissional são
                  fundamentais para construir uma relação terapêutica sólida e efetiva.
                </p>
                <Button asChild>
                  <Link href="/sobre">Leia Mais Sobre Mim</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Como Posso Ajudar Section */}
      <section id="servicos" className="py-20 px-4 scroll-mt-20" style={{ backgroundColor: "#515b6e" }}>
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Como Posso Ajudar</h2>
              <p className="text-lg max-w-2xl mx-auto text-pretty" style={{ color: "#edf3f3" }}>
                Oferecendo suporte profissional e humanizado em sua jornada de autoconhecimento
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card
                  className="border-2 hover:border-primary transition-all duration-300 h-full"
                  style={{ backgroundColor: "#edf3f3" }}
                >
                  <CardContent className="p-6">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                      style={{ backgroundColor: "#93aac3" }}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3" style={{ color: "#515b6e" }}>
                      {feature.title}
                    </h3>
                    <p className="leading-relaxed" style={{ color: "#817f8d" }}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center">
              <Button asChild variant="outline" size="lg" style={{ borderColor: "#edf3f3", color: "#edf3f3" }}>
                <Link href="/servicos">Ver Todos os Serviços</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Por Que Escolher Section */}
      <section className="py-20 px-4 bg-[#BFDDF3]">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-4 text-[#515b6e]">Por Que Escolher Este Atendimento?</h2>
            <p className="text-center text-[#515b6e] mb-16 max-w-2xl mx-auto">
              Comprometimento com seu bem-estar e desenvolvimento pessoal
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <Card key={idx} className="bg-white border-[#93aac3]">
                  <CardContent className="p-6">
                    <benefit.icon className="h-12 w-12 text-[#515b6e] mb-4" />
                    <h3 className="text-xl font-semibold mb-2 text-[#515b6e]">{benefit.title}</h3>
                    <p className="text-[#515b6e]">{benefit.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Áreas de Atuação Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Áreas de Atuação</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Principais questões que trabalho na terapia com adolescentes e adultos
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <ScrollReveal key={index} delay={index * 80}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-secondary/30 rounded-lg flex items-center justify-center mb-4">
                      <area.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{area.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ambiente de Trabalho Section */}
      <section className="py-20 px-4 bg-[#BFDDF3]">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-4 text-[#515b6e]">Ambiente de Trabalho</h2>
            <p className="text-center text-[#515b6e] mb-16 max-w-2xl mx-auto">
              Conheça o espaço acolhedor e confortável do consultório
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal delay={0}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/modern-therapy-office-waiting-room-with-plants.jpg"
                      alt="Sala de espera"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Sala de Espera</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/cozy-therapy-consultation-room-comfortable-chairs.jpg"
                      alt="Consultório principal"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Consultório Principal</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/comfortable-therapy-seating-area-natural-light.jpg"
                      alt="Área de atendimento"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Área de Atendimento</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/peaceful-therapy-office-bookshelf-warm-lighting.jpg"
                      alt="Espaço acolhedor"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Espaço Acolhedor</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/professional-therapy-office-desk-organized.jpg"
                      alt="Mesa de trabalho"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Mesa de Trabalho</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <Card className="overflow-hidden group cursor-pointer">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted relative overflow-hidden">
                    <img
                      src="/calming-therapy-room-corner-with-window.jpg"
                      alt="Ambiente tranquilo"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">Ambiente Tranquilo</h3>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Livros Recomendados Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Livros Recomendados</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Leituras que podem complementar seu processo terapêutico
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedBooks.map((book, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-0">
                    <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden">
                      <BookOpen className="w-16 h-16 text-muted-foreground/30 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1 text-balance">{book.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{book.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-12 text-center">
              <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                Essas são apenas sugestões de leitura. Durante as sessões, posso recomendar materiais específicos de
                acordo com suas necessidades individuais.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-[#BFDDF3]">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-4 text-[#515b6e]">Perguntas Frequentes</h2>
            <p className="text-center text-[#515b6e] mb-16 max-w-2xl mx-auto">
              Respostas às suas dúvidas sobre o atendimento e o processo terapêutico
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contato" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Entre em Contato</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Agende sua consulta e dê o primeiro passo para o seu bem-estar
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Endereço</h4>
                          <p className="text-sm text-muted-foreground">
                            Rua Exemplo, 123 - Sala 45
                            <br />
                            Centro - Cidade/Estado
                            <br />
                            CEP: 00000-000
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Telefone/WhatsApp</h4>
                          <p className="text-sm text-muted-foreground">(00) 00000-0000</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Email</h4>
                          <p className="text-sm text-muted-foreground">contato@psicologo.com.br</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Horário de Atendimento</h4>
                          <p className="text-sm text-muted-foreground">
                            Segunda a Sexta: 8h às 18h
                            <br />
                            Sábado: 8h às 12h
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={200}>
                <Card>
                  <CardContent className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold mb-6">Agende Sua Consulta</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="nome">Nome Completo *</Label>
                        <Input
                          id="nome"
                          name="nome"
                          placeholder="Digite seu nome completo"
                          required
                          value={formData.nome}
                          onChange={handleChange}
                          className="mt-1.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="telefone">Telefone/WhatsApp *</Label>
                        <Input
                          id="telefone"
                          name="telefone"
                          type="tel"
                          placeholder="(00) 00000-0000"
                          required
                          value={formData.telefone}
                          onChange={handleChange}
                          className="mt-1.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-1.5"
                        />
                      </div>

                      <div>
                        <Label htmlFor="tipoAtendimento">Tipo de Atendimento *</Label>
                        <Select required value={formData.tipoAtendimento} onValueChange={handleSelectChange}>
                          <SelectTrigger className="mt-1.5">
                            <SelectValue placeholder="Selecione o tipo de atendimento" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="presencial">Presencial</SelectItem>
                            <SelectItem value="online">Online</SelectItem>
                            <SelectItem value="sem-preferencia">Sem preferência</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="mensagem">Mensagem</Label>
                        <Textarea
                          id="mensagem"
                          name="mensagem"
                          placeholder="Conte um pouco sobre o que você gostaria de trabalhar na terapia ou deixe uma mensagem..."
                          rows={5}
                          value={formData.mensagem}
                          onChange={handleChange}
                          className="mt-1.5 resize-none"
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full">
                        <Send className="w-4 h-4 mr-2" />
                        Enviar via WhatsApp
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        Ao clicar, você será redirecionado para o WhatsApp com sua mensagem preenchida.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 px-4 bg-[#BFDDF3]">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-4 text-[#515b6e]">Localização</h2>
            <p className="text-center text-[#515b6e] mb-16 max-w-2xl mx-auto">
              Fácil acesso e estacionamento disponível
            </p>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-8">
            <ScrollReveal>
              <Card className="h-full">
                <CardContent className="p-0 overflow-hidden h-full">
                  <div className="aspect-video lg:aspect-square w-full bg-muted flex items-center justify-center">
                    <div className="text-center p-8">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Rua Exemplo, 123 - Sala 45
                        <br />
                        Centro - Cidade/Estado
                      </p>
                      <p className="text-sm text-muted-foreground mt-4">
                        (Substitua por um mapa incorporado do Google Maps)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Como Chegar</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-sm">
                          <strong>De Carro:</strong> Estacionamento disponível no local e nas proximidades
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-sm">
                          <strong>Transporte Público:</strong> Próximo às linhas de ônibus 123, 456 e 789
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-sm">
                          <strong>Acessibilidade:</strong> Prédio com rampa de acesso e elevador
                        </span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Estrutura do Consultório</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-sm">Sala de atendimento privativa e climatizada</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-sm">Sala de espera confortável</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-sm">Banheiro exclusivo para pacientes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-sm">Wi-Fi disponível</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">✓</span>
                        <span className="text-sm">Ambiente acolhedor e seguro</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2">Primeira Consulta</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Recomendo chegar com 10 minutos de antecedência para preencher a ficha cadastral e se acomodar.
                    </p>
                    <Button asChild size="sm" className="w-full">
                      <a href="#contato">Agendar Agora</a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
