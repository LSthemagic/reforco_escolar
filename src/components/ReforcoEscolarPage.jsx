import React from 'react';
import DarkVeil from './DarkVeil';
import { Button } from '@/components/ui/button'; // Botão do Shadcn/ui
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'; // Card do Shadcn/ui
import { BookOpen, User, MapPin, Target } from 'lucide-react'; // Ícones para um toque visual

const ReforcoEscolarPage = () => {
  // Adapte o DDD se necessário. Usando 75 para Feira de Santana.
  const whatsappNumber = '5575982245589';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="relative w-full min-h-screen text-white flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 -z-10">
        <DarkVeil style={{position: 'relative'}} />
      </div>

      <Card className="max-w-4xl w-full bg-white/80 backdrop-blur-md border-0 text-gray-900 p-6 md:p-8 rounded-3xl shadow-2xl z-10">
        <header className="mb-8">
          <span className="inline-block px-4 py-2 mb-6 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border border-blue-200">
            Prof.ª M.ª Mônica Lorena
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Reforço Escolar Personalizado
          </h1>
          <p className="text-base text-gray-700 mt-4 max-w-2xl leading-relaxed">
            Aulas individuais e personalizadas para destravar o potencial de aprendizado do seu filho, com foco no Ensino Fundamental.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="space-y-6">
            <div className="flex items-start gap-4">
              <User className="w-7 h-7 text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Para Quem</h3>
                <p className="text-sm text-gray-600 mt-1">Ensino Fundamental (1º ao 6º ano) • Língua Portuguesa</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Target className="w-7 h-7 text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Foco</h3>
                <p className="text-sm text-gray-600 mt-1">Aulas individuais, preparação para provas e recuperação de conteúdos.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <BookOpen className="w-7 h-7 text-blue-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg">Disciplinas</h3>
                <p className="text-sm text-gray-600 mt-1">Acompanhamento completo para o Ensino Fundamental, com ênfase em Português.</p>
              </div>
            </div>
          </section>

          <section className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="w-7 h-7 text-blue-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg">Local</h3>
                  <p className="text-sm text-gray-600 mt-1">Condomínio Recanto dos Pássaros, Feira de Santana - BA</p>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.123456789012!2d-38.9616!3d-12.2616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE1JzQwLjAiUyAzOMKwNTcnMzYuMCJX!5e0!3m2!1sen!2sbr!4v1699999999999!5m2!1sen!2sbr&markers=icon:https://maps.google.com/mapfiles/kml/shapes/schools.png|-12.23398898942664, -38.90970253416742"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização do Condomínio Recanto dos Pássaros"
                ></iframe>
              </div>
            </div>

            <div>
              <Button asChild size="lg" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 rounded-lg py-4 shadow-lg transition-all duration-300 text-lg font-semibold">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Agendar via WhatsApp</a>
              </Button>

              <p className="text-center text-sm text-gray-500 mt-6">
                Ou ligue: <span className="font-semibold text-gray-900">(75) 98224-5589</span>
              </p>
            </div>
          </section>
        </main>

        <footer className="mt-8 text-sm text-gray-500 text-center border-t border-gray-200 pt-6">
          Aulas presenciais • Vagas limitadas • Ensino personalizado e eficaz
        </footer>
      </Card>
    </div>
  );
};

export default ReforcoEscolarPage;