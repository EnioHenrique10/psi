"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MapPin, Phone, Mail, Clock, Send, Car, Bus, Coffee, Wifi, Shield, Building2 } from "lucide-react"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    telefone: "",
    email: "",
    mensagem: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Formata a mensagem para WhatsApp
    const message = `Olá! Gostaria de agendar uma consulta.%0A%0A*Nome:* ${formData.nome}%0A*Telefone:* ${formData.telefone}%0A*Email:* ${formData.email}%0A*Mensagem:* ${formData.mensagem}`

    // Abre o WhatsApp (substitua pelo número real)
    const whatsappNumber = "5500000000000" // Formato: 55 + DDD + número
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const officeFeatures = [
    {
      icon: Shield,
      title: "Privacidade Total",
      description: "Sala isolada acusticamente para garantir sigilo absoluto",
    },
    {
      icon: Coffee,
      title: "Sala de Espera",
      description: "Ambiente acolhedor com café, água e revistas",
    },
    {
      icon: Wifi,
      title: "Wi-Fi Disponível",
      description: "Internet de alta velocidade para atendimentos online",
    },
    {
      icon: Building2,
      title: "Acessibilidade",
      description: "Prédio com elevador e rampa de acesso",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Entre em Contato</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Estou aqui para ajudar. Agende sua consulta e dê o primeiro passo para o seu bem-estar.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-2xl font-bold mb-6">Informações de Contato</h2>
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">Endereço</h3>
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
                          <h3 className="font-semibold mb-1">Telefone/WhatsApp</h3>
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
                          <h3 className="font-semibold mb-1">Email</h3>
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
                          <h3 className="font-semibold mb-1">Horário de Atendimento</h3>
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
                    <h2 className="text-2xl font-bold mb-6">Agende Sua Consulta</h2>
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

      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-4">Estrutura do Consultório</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty">
              Um espaço pensado para oferecer conforto, privacidade e acolhimento
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {officeFeatures.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="text-center h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-center mb-8">Localização do Consultório</h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <ScrollReveal>
              <Card>
                <CardContent className="p-0 overflow-hidden">
                  <div className="aspect-video w-full bg-muted flex items-center justify-center">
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
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Car className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">De Carro</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Estacionamento conveniado no prédio ao lado. Desconto especial para pacientes mediante
                          validação.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Bus className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">De Transporte Público</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Linhas de ônibus próximas: 101, 202, 303
                          <br />
                          Ponto de ônibus a 2 minutos caminhando
                          <br />
                          Estação de metrô mais próxima: Centro (10 min a pé)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-accent/10">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3">Dicas para sua Primeira Visita</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Chegue com 5-10 minutos de antecedência</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Traga documento com foto para cadastro</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Vista-se confortavelmente</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>Água e café disponíveis na sala de espera</span>
                      </li>
                    </ul>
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
